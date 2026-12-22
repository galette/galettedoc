.. _openid_connect:

*******************************
Sign in elsewhere with Galette
*******************************

.. versionadded:: 2.0.0

.. warning::

   This is an **experimental** feature.

   Try it on a test instance before your production one, watch carefully, and `report what you find <https://github.com/galette/galette/issues/new/choose>`_.

Members can use their Galette account on the other sites of your association: Nextcloud, WordPress, a wiki... They have a single password to remember, and they sign in on Galette itself: the other sites never see that password. When a membership ends, so does the access to those sites, if you want it to.

Galette uses the OpenID Connect standard, which a lot of applications know.

Before you start
================

* **Check PHP**: the ``openssl`` PHP extension must be loaded, see :ref:`prerequisites <prerequis>`. Without it, signing in on other sites does not exist in Galette: neither its setting, nor the applications page, nor its commands are there,
* **Enable signing in**: check **Enable signing in on other sites** in the security parameters of the :ref:`preferences <man_preferences>`, or run ``openid:enable`` from the :ref:`command line <cli_openid>`. Unchecking it later deletes nothing: nobody can sign in on these sites any more, until it is checked again,
* **Set the address of Galette**: fill in **Galette base URL** in the :ref:`preferences <man_preferences>`. It must start with ``https``. Sites remember it: do not change it afterwards,
* **Check your web server**: open ``https://galette.example.org/.well-known/openid-configuration``, with the address of your own instance. You must get a page of technical data. If you get an error, see :ref:`the web server configuration <openid_connect_server>`.

.. _openid_connect_add:

Add a site
==========

Those granted the **Manage API applications, and the tokens of all members** permission - administrators by default, see :ref:`roles <roles>` - manage sites from **Configuration > Applications**. Click on **Add an application**, and choose the kind of site: Nextcloud, WordPress, DokuWiki, Drupal, Flarum, or **Another application**.

.. image:: ../_styles/static/images/usermanual/openid_applications.png
   :scale: 50%
   :align: center
   :alt: List of applications

Unless you chose another application, Galette only needs the **Address of the site**, as members type it. For another application, enter its **Redirect URIs**: its documentation, or its own settings page, gives them. They must be exactly the same.

Then choose:

* **Who can use it**: all active members, members whose dues are up to date, groups managers with staff members and administrators, or staff members and administrators only. Others are told why they are refused,
* **What the application gets**: the data Galette sends about members. Only check what the site needs, see :ref:`the list <openid_connect_data>`,
* **Application of the association**: members are not asked whether they agree to send their data to the site. Only check it for a site your association is in charge of.

.. image:: ../_styles/static/images/usermanual/openid_application_form.png
   :scale: 50%
   :align: center
   :alt: Adding a Nextcloud site

Once the form is saved, Galette displays the values to enter in the settings of the site: an **Identifier**, a **Secret** and the **Address of the OpenID Connect provider**. The secret is displayed **only once**. If it is lost, **Replace the secret**, at the bottom of the page of the application, gives a new one.

Below, ``https://galette.example.org`` stands for the address of your instance.

Nextcloud
---------

1. In Nextcloud, install the **OpenID Connect user backend** application.
2. From **Administration settings > OpenID Connect**, register a new provider.
3. Enter ``Galette`` as **Identifier**: it is the name members see on the login page.
4. Copy the identifier given by Galette in **Client ID**, and the secret in **Client secret**.
5. Enter ``https://galette.example.org/.well-known/openid-configuration`` as **Discovery endpoint**.
6. To get Galette groups in Nextcloud, enter ``openid email profile groups`` as **Scope**, and check **Use group provisioning**.

Keep **Use unique user ID** checked: Galette members and groups then never mix up with the accounts and groups Nextcloud already has. Someone who already has a Nextcloud account gets another one.

WordPress
---------

1. In WordPress, install the **OpenID Connect Generic Client** extension.
2. From **Settings > OpenID Connect Client**, open **Quick Setup: Import from Discovery Document**, enter ``https://galette.example.org/.well-known/openid-configuration`` and click on **Load Configuration**. The addresses are filled in.
3. Copy the identifier given by Galette in **Client ID**, and the secret in **Client Secret Key**.
4. Enter ``openid profile email`` as **OpenID Scope**: it is not filled in by the import.
5. Enter ``{name}`` as **Display Name Formatting** to display the name of members rather than their login.
6. Click on **Save Changes**.

An account is created in WordPress the first time a member signs in. If an account with the same email address already exists, the member is refused.

.. warning::

   **Link Existing Users** lets members use that account, once they have confirmed their email address in Galette; the others are refused. Leave **Link Users Without Verified Email** unchecked: it is of no use with Galette.

When they log out, members come back to the login page of WordPress, whose address holds their language. Galette knows this address for its default language and for English. If members use other languages, add the same address with each one of them in **Addresses after logging out**, on the page of the application in Galette.

DokuWiki
--------

1. In DokuWiki, install the **oauth** and **oauthgeneric** plugins.
2. In the configuration manager, choose ``oauth`` as authentication backend.
3. Fill in the settings of the **oauthgeneric** plugin:

   * application UID: the identifier given by Galette,
   * application secret: the secret given by Galette,
   * authentication endpoint: ``https://galette.example.org/oauth/authorize``,
   * token endpoint: ``https://galette.example.org/oauth/token``,
   * user info API endpoint: ``https://galette.example.org/oauth/userinfo``,
   * URL to log the user out: ``https://galette.example.org/oauth/logout``,
   * authorization method: ``Bearer Header``,
   * scopes: ``openid,profile,email,groups``,
   * state parameter: checked,
   * username: ``preferred_username``,
   * full name: ``name``,
   * user email: ``email``,
   * user groups: ``groups``.

4. In the settings of the **oauth** plugin, allow authenticated users to be registered, unless anybody can already register on your wiki.

.. warning::

   DokuWiki uses the groups it gets as they are: members of a Galette group named ``admin`` become administrators of the wiki. If you do not need Galette groups there, uncheck them in Galette and leave the last setting empty.

Drupal
------

1. In Drupal, install the **OpenID Connect** module, version 1.7 or later of the 8.x-1 branch.
2. From **Configuration > Web services > OpenID Connect**, check **Generic**.
3. Copy the identifier given by Galette in **Client ID**, and the secret in **Client secret**.
4. Fill in the addresses:

   * **Authorization endpoint**: ``https://galette.example.org/oauth/authorize``,
   * **Token endpoint**: ``https://galette.example.org/oauth/token``,
   * **UserInfo endpoint**: ``https://galette.example.org/oauth/userinfo``.

5. In **OpenID buttons display in user login form**, choose **Above**: the button is hidden otherwise.
6. Check **Override registration settings**, unless visitors can already create their own account.
7. Click on **Save configuration**.

An account is created in Drupal the first time a member signs in. If an account with the same email address already exists, the member is refused.

.. warning::

   Leave **Automatically connect existing users** unchecked, in the **Advanced** section: Drupal does not check that the member has confirmed their email address in Galette.

Drupal asks Galette for the password each time a member signs in, unless you uncheck **Login** in **Prompt**. Logging out from Drupal does not log members out from Galette.

Flarum
------

1. In Flarum, install the **OIDC** extension, ``floxum/flarum-ext-oidc``: version 2 for Flarum 2, version 1.21 for Flarum 1.8.
2. On the page of the extension, click on **Configure OIDC Providers**.
3. Enter ``galette`` as **Unique ID**, exactly: the address members are sent back to depends on it.
4. Enter ``https://galette.example.org`` as **Discovery URL**, and ``Galette`` as **Button Title**.
5. Copy the identifier given by Galette in **Client ID**, and the secret in **Client Secret**.
6. Click on **Add New Provider to List**, then on **Save All Changes to Database**: nothing is saved before.

The first time they sign in, members confirm the username and the email address that Flarum suggests. Unless they have already confirmed this address in Galette, Flarum sends them an email to do so: the forum must be able to send emails.

Logging out from Flarum does not log members out from Galette.

Other applications
------------------

Any application that supports OpenID Connect can be used. Most of them ask for the address of the provider, ``https://galette.example.org``, or for the one of its configuration, ``https://galette.example.org/.well-known/openid-configuration``. Others ask for each address:

* **authorization**: ``https://galette.example.org/oauth/authorize``,
* **token**: ``https://galette.example.org/oauth/token``,
* **user information**: ``https://galette.example.org/oauth/userinfo``,
* **keys** (JWKS): ``https://galette.example.org/oauth/keys``,
* **logout**: ``https://galette.example.org/oauth/logout``.

Leave **The application runs on a server** checked for a website. Uncheck it for an application that runs on a phone, on a computer or in the browser: it gets no secret, must use PKCE with the ``S256`` method, and members are always asked whether they agree.

.. _openid_connect_data:

What sites get
==============

A site gets what is checked on its page in Galette, as long as it asks for it. The technical names below are the scopes to enter in its settings, then the fields it gets:

* **Sign in with the Galette account** (``openid``): ``sub``, the member identifier, that never changes,
* **Name, login and language** (``profile``): ``name``, ``given_name``, ``family_name``, ``preferred_username`` and ``locale``,
* **Email address** (``email``): ``email``, and ``email_verified``, which tells whether the member has confirmed it with the code Galette sends to this address,
* **Phone number** (``phone``): ``phone_number``, the mobile phone one if there is one,
* **Postal address** (``address``): ``address``,
* **Groups** (``groups``): ``groups``, the names of the groups of the member,
* **Role** (``roles``): ``roles``, with ``admin``, ``staff`` and ``groupmanager``,
* **Membership** (``membership``): ``membership_status``, ``membership_up_to_date`` and ``membership_due_date``,
* **Birth date and place, gender, job and GPG key** (``personal``): ``birthdate``, ``birthplace``, ``gender``, ``job`` and ``gpg_id``,
* **Social networks** (``socials``): ``socials``.

Empty information is not sent.

.. warning::

   An email address only belongs to the member for sure when ``email_verified`` is true: addresses entered by staff members or imported are not confirmed. Avoid the settings that link an existing account of a site from the email address alone, unless the site checks ``email_verified``.

What members see
================

Members click on the button of the site, and reach the login page of Galette, which tells where they are going. They log in as usual, with their :ref:`second factor <man_2fa>` if they have one. If they are already logged in to Galette, they have nothing to type.

The first time, Galette lists what the site will get and asks whether they agree. It does not ask again, unless the site wants to know more.

.. image:: ../_styles/static/images/usermanual/openid_authorize.png
   :scale: 50%
   :align: center
   :alt: A member is asked to authorize a site

**Connected applications**, in the **My Account** menu, lists the sites they use. **Disconnect** ends the access of a site: it no longer gets anything from Galette, but it keeps what it already knows.

When they log out from a site that supports it, members are logged out from Galette as well. Galette may ask them first.

The super administrator is not a member, and cannot sign in elsewhere.

.. note::

   When an account is deactivated, or when a member no longer fulfils the conditions you have chosen, Galette refuses them from then on. A site where they are already logged in may keep their session open until it expires.

.. _openid_connect_plugin:

Coming from the OAuth2 plugin
=============================

This feature replaces the OAuth2 plugin. Sites that use it can be imported, with their identifier and secret:

1. Keep the ``config.yml`` file of the plugin, and back it up.
2. Click on **Import applications of the OAuth2 plugin** on the applications page, or use the :ref:`command line <cli_openid>`. Galette displays what will be imported, and why some sites cannot be.
3. Update the plugin to version 4: it keeps the former addresses alive, so that sites go on working without any change.

Members have to sign in again on each site, and agree once. Addresses that start with ``http`` are not imported: sites must use ``https``.

While the plugin is active, signing in on other sites stays enabled, whatever the setting says: the sites that still use its former addresses rely on it.

Once every site uses the addresses of Galette given above, remove the plugin.

.. _openid_connect_server:

Web server configuration
========================

Some servers refuse addresses that start with a dot, which is a good thing for hidden files, but prevents sites from reading ``/.well-known/openid-configuration``.

With Nginx, add this to the configuration of Galette, next to the other ``location`` blocks:

.. code-block:: nginx

   location = /.well-known/openid-configuration {
       rewrite ^ /index.php last;
   }

With Apache, the ``.htaccess`` file provided with Galette is enough, unless the configuration of the server refuses such addresses; ask your hosting provider.

If something goes wrong
=======================

* **Nobody can sign in with Galette until its address is set**: fill in **Galette base URL** in the preferences, with an address that starts with ``https``,
* **The site cannot read the configuration**: the server of the site must be able to reach Galette. Nextcloud and WordPress refuse addresses of a local network by default,
* **The site refuses members because their email address is not verified**: they can confirm it from their card, with **Confirm this address**. Sites may also have a setting to accept other addresses,
* **Members without an email address are refused**: the site asks for this address, and there is no valid one on their card. Add one. If the site can do without it, remove ``email`` from the scopes in the settings of the site. Only unchecking **Email address** in Galette is not enough: the site would be refused for all members,
* **The redirect address is refused**: the one the site sends is not among the **Redirect URIs** of the application in Galette. Copy it from the settings of the site, down to the final slash,
* **The secret is refused**: replace it from the page of the application, then enter the new one in the settings of the site,
* **Information is missing on the site**: it must be both checked in Galette and asked for by the site, in its scopes.
