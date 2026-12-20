.. _api:

********
REST API
********

.. versionadded:: 1.4.0

.. warning::

   This is an **experimental** feature.

   Try it on a test instance before your production one, watch carefully, and `report what you find <https://github.com/galette/galette/issues/new/choose>`_.

The REST API lets other applications - a script, the association website, a spreadsheet... - read Galette data: members, contributions, transactions and groups. Where :ref:`webhooks <webhooks>` notify a service when something changes, the API answers the questions the service asks.

The API only reads data for now: nothing can be created, changed or removed through it.

Enabling the API
================

The API is off until the ``api`` :ref:`experimental feature <experimental_features>` is enabled, from the advanced configuration page or with the :ref:`command line <cli_features>`:

::

    $ php bin/console galette:feature:enable api

While it is off, every API address answers that it does not exist, and the pages to manage tokens are not displayed.

.. _api_tokens:

Tokens
======

An application reaches the API with a **personal access token**: a secret that starts with ``gal_``, created by a member. The application then acts **on behalf of this member**, with their own rights: it sees what the member sees once logged in to Galette, no more. A token given to an application by a staff member can therefore read all members data; create tokens from the account with the fewest rights that is enough.

Members manage their tokens from **My Account > API tokens**. To create one, give it a **Name** that tells what it is used for, and an **Expiration date** if it should stop working at some point; leave the date empty for a token that never expires. Then click on **Create token**.

**Allowed IP addresses** limits the token to the servers that use it: enter their addresses or ranges, one per line, such as ``192.0.2.10``, ``192.0.2.0/24`` or ``2001:db8::/32``. If the token leaks, it is then useless from anywhere else. A server often has both an IPv4 and an IPv6 address: enter both. Leave the field empty to allow any address.

A token cannot be changed once created: if the address of your server changes, create another token.

If Galette is behind a proxy, :ref:`its depth must be set <proxy_ip>` for this limit to work: the form shows the address Galette sees you with, which must be yours and not the one of the proxy.

The token is displayed **only once**, right after its creation, with a button to copy it: Galette only keeps a fingerprint of it, and cannot show it again. If it is lost, revoke it and create another one.

The list shows, for each token, its scopes, its creation and expiration dates, and when it was last used. The bin icon of the **Actions** column revokes it, after a confirmation: applications using it are refused from their next request.

Those granted the **Manage API tokens of all members** permission - administrators by default, see :ref:`roles <roles>` - see the tokens of everyone from **Configuration > API tokens**, and can revoke them.

The super administrator is not a member, and cannot own tokens.

Tokens can also be managed from the :ref:`command line <cli_api>`.

.. note::

   A token stops working as soon as its owner can no longer log in, for example when their account is deactivated.

   Changing your password does not revoke your tokens, so that your scripts keep working. If someone else may have had access to your account, revoke the tokens you do not recognize too.

Using the API
=============

Addresses of the API start with ``/api/v1/`` under the address of your Galette instance. Each request carries the token in its ``Authorization`` header:

::

    $ curl -H "Authorization: Bearer gal_..." https://galette.example.org/api/v1/me

Answers are JSON documents. Available addresses are:

* ``/me``: the member who owns the token, and the token itself,
* ``/members`` and ``/members/{id}``: members,
* ``/contributions`` and ``/contributions/{id}``: contributions,
* ``/transactions`` and ``/transactions/{id}``: transactions,
* ``/groups`` and ``/groups/{id}``: groups.

Members who cannot display the members list in Galette cannot read ``/members`` either: they get their own information from ``/me``.

``/members`` accepts a ``q`` parameter, a simple search as from the members list. ``/contributions`` and ``/transactions`` accept a ``member`` parameter, a member identifier, to get only the entries of that member.

``/members`` also takes the filters of the members list, which can be combined:

* ``field``: where ``q`` is searched: ``name`` (the default one), ``number``, ``company_name``, ``address``, ``email``, ``job``, ``infos`` or ``id``,
* ``membership``: ``up_to_date``, ``close_expiry``, ``late``, ``never``, ``staff``, ``admin`` or ``none`` for non members,
* ``account``: ``active``, ``inactive`` or ``all``; when it is missing, the default accounts filter set in the preferences applies, as on the members list,
* ``email``: ``with`` or ``without`` an email address,
* ``group``: a group identifier, its direct subgroups being included, or ``none`` for members who are in no group.

For example, active members whose membership has expired:

::

    $ curl -H "Authorization: Bearer gal_..." "https://galette.example.org/api/v1/members?membership=late&account=active"

A filter with an unknown value is refused with a 400 error, rather than ignored.

Lists are split in pages, with the ``page`` and ``per_page`` parameters: 20 entries per page by default, 100 at most. Their answer gives the entries in ``data``, and in ``meta`` the number of entries of the whole list:

.. code-block:: json

   {
       "data": [
           {"id": 42, "name": "Doe", "surname": "Jane", "...": "..."}
       ],
       "meta": {"total": 135, "page": 1, "per_page": 20}
   }

Data is the same as the one :ref:`webhooks send <webhooks_payload>`: members fields follow the :ref:`core fields access rights <fields_acls>` for the token owner, and the password is never sent.

What cannot be seen is answered as not found: a member asking for the information of another one gets the same answer as for a member that does not exist.

Errors are JSON documents too, following the `RFC 9457 <https://www.rfc-editor.org/rfc/rfc9457>`_: the HTTP status, its title and, most of the time, an explanation:

.. code-block:: json

   {
       "type": "about:blank",
       "title": "Not Found",
       "status": 404,
       "detail": "Member not found."
   }

A token used from an address it is not allowed from is refused with a 403 error, and the address Galette saw is written in its logs.

Too many requests with an invalid token from the same address are refused for a while: the answer then gives in its ``Retry-After`` header the number of seconds to wait.

Valid tokens keep working from this address in the meantime.

.. _api_authorization_header:

"A bearer token is required"
----------------------------

If the API gives this answer although your requests carry a token, the web server does not pass the ``Authorization`` header on to PHP. This happens with Apache when PHP runs through PHP-FPM, FastCGI or CGI.

The ``.htaccess`` file of the ``webroot`` directory takes care of it, but many servers do not read ``.htaccess`` files (``AllowOverride None``). Add this directive to the configuration of the virtual host in that case, in the ``<Directory>`` section of Galette, then reload Apache:

.. code-block:: apache

   <Directory /var/www/galette/galette/webroot/>
       CGIPassAuth On
   </Directory>

It requires Apache 2.4.13 or above. On a shared hosting where you cannot change this configuration, ask your host to pass the ``Authorization`` header on to PHP.

With Nginx, the header is passed on without any setting, unless a proxy in front of it removes it.

Complete description
====================

The API is described in the `OpenAPI <https://www.openapis.org/>`_ format, at ``/api/v1/openapi.json`` on your instance; no token is needed to read it. Many tools read this description: to browse the API, try requests, or generate code to use it.

.. _api_explorer:

Explore the API
===============

Your instance also shows this description as a page, at ``/api/v1/explorer``: it lists the endpoints, with their parameters and the data they return. No token is needed to browse it.

To try a request, open an endpoint and click :guilabel:`Test Request`, paste your token in the :guilabel:`Bearer Token` field, then click :guilabel:`Send`. Your browser sends the request to your instance, with the rights of the token owner; nothing is sent to another site.

The token is not stored by the page: paste it again after reloading it.

Use an API client
=================

API clients are desktop applications to prepare, send and keep requests. Most of them, like `Bruno <https://www.usebruno.com/>`_, `Insomnia <https://insomnia.rest/>`_ or `Postman <https://www.postman.com/>`_, import an OpenAPI description: give them the address ``https://galette.example.org/api/v1/openapi.json`` of your instance, then set your token as bearer token in the authentication of the imported collection.
