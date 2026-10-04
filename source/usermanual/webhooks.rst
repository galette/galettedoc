.. _webhooks:

********
Webhooks
********

.. versionadded:: 1.4.0

Webhooks let Galette notify other services - an automation tool, the association website, an accounting software... - when members, contributions, transactions or groups change. Rather than asking Galette again and again whether something happened, the service gives an address, and Galette sends it a request each time one of the chosen events occurs.

Each notification is an HTTP ``POST`` request with a JSON body, signed so the receiver can make sure it comes from your Galette instance. Notifications are sent in the background, and tried again for a while when the service does not answer.

.. image:: ../_styles/static/images/usermanual/webhooks_list.png
   :scale: 50%
   :align: center
   :alt: Webhooks list

Managing webhooks
=================

Webhooks are managed from the **Configuration > Webhooks** menu, which only administrators can reach. Each webhook has:

* **Name**: a label for you, never sent,
* **URL**: the address requests are sent to. Only ``http`` and ``https`` addresses are accepted, without any login or password in them. Prefer ``https``: with ``http``, data travels unencrypted, and the list shows a warning next to such addresses,
* **Data access level**: members data is sent as a user with this role would see it - see :ref:`what is sent <webhooks_payload>`,
* **Active**: an inactive webhook is kept, but nothing is sent to it,
* **Events**: what the service is notified of.

.. image:: ../_styles/static/images/usermanual/webhook_form.png
   :scale: 50%
   :align: center
   :alt: Webhook form

Once the webhook is stored, its form shows the **signing secret** the receiver needs to :ref:`check requests <webhooks_signature>`, with a button to copy it. **Generate a new secret** replaces it at once: the receiver refuses requests until it is given the new one.

Available events are:

* **Members**: ``member.created``, ``member.updated`` and ``member.deleted``,
* **Contributions**: ``contribution.created``, ``contribution.updated`` and ``contribution.deleted``,
* **Transactions**: ``transaction.created``, ``transaction.updated`` and ``transaction.deleted``,
* **Groups**: ``group.created``, ``group.updated`` and ``group.deleted``.

Removing a member also removes their contributions and transactions: a ``contribution.deleted`` and a ``transaction.deleted`` event is sent for each of them, before ``member.deleted``.

.. note::

   Group events carry neither the members nor the managers of the group, and adding or removing them is not reported as such.

.. _webhooks_payload:

What is sent
============

Every request carries a JSON body with the event type, the date it occurred on, and the data of the changed item:

.. code-block:: json

   {
       "type": "member.created",
       "timestamp": "2026-10-04T22:33:30+00:00",
       "data": {
           "id": 42,
           "status": {"id": 9, "label": "Non-member"},
           "name": "Doe",
           "surname": "Jane",
           "email": "jane.doe@example.org",
           "town": "Lyon",
           "creation_date": "2026-10-04",
           "active": true,
           "due_date": null,
           "...": "..."
       }
   }

Members fields follow the :ref:`core fields access rights <fields_acls>`: a field is sent only if a user with the webhook **data access level** - group manager, staff member or administrator - is allowed to see it. The password is never sent, whatever the level. Choose the lowest level the service actually needs.

Contributions and transactions carry a short summary of the member they belong to, filtered the same way; their comment or description is sent from the staff member level only. A ``member.deleted`` event only carries the identifier, name, first name and email address of the removed member, since nothing else is left once they are removed.

Requests also have the following headers:

* **webhook-id**: an identifier of the notification. It stays the same when a notification is sent again, so the receiver can ignore one it already handled,
* **webhook-timestamp**: when the request was signed, as a Unix timestamp,
* **webhook-signature**: the signature of the request,
* **User-Agent**: ``Galette/`` followed by the Galette version.

.. _webhooks_signature:

Checking signatures
===================

Requests are signed following the `Standard Webhooks <https://www.standardwebhooks.com/>`_ specification, and libraries checking them exist for most languages: using one is the easiest way. The receiver should refuse any request whose signature does not match, as well as requests signed more than a few minutes ago.

Without such a library, the check goes as follows: the secret is the part after ``whsec_``, base64 decoded. The signature is the base64 encoded HMAC-SHA256 of the ``webhook-id``, ``webhook-timestamp`` and raw body values, joined with dots, prefixed with ``v1,``. In PHP:

.. code-block:: php

   <?php
   $secret = 'whsec_...'; // the secret shown on the webhook form
   $body = file_get_contents('php://input');
   $id = $_SERVER['HTTP_WEBHOOK_ID'] ?? '';
   $timestamp = $_SERVER['HTTP_WEBHOOK_TIMESTAMP'] ?? '';

   $key = base64_decode(substr($secret, strlen('whsec_')));
   $expected = 'v1,' . base64_encode(hash_hmac('sha256', "$id.$timestamp.$body", $key, true));

   $valid = abs(time() - (int)$timestamp) <= 300;
   $signatures = explode(' ', $_SERVER['HTTP_WEBHOOK_SIGNATURE'] ?? '');
   if (!$valid || !in_array(true, array_map(fn ($s) => hash_equals($expected, $s), $signatures), true)) {
       http_response_code(401);
       exit;
   }

   $event = json_decode($body, true);
   // handle $event['type'] and $event['data']

Use the raw body exactly as received: decoding then encoding JSON again changes it, and the signature no longer matches.

Deliveries and retries
======================

A notification is delivered when the service answers with a ``2xx`` status code. Any other answer, no answer within 5 seconds, or a redirection - redirections are never followed - counts as a failure, and the notification is tried again later: 1 minute, 5 minutes, 30 minutes, 2 hours, then 8 hours after the previous attempt. After 6 failed attempts, Galette gives up.

A ``410 Gone`` answer means the service no longer wants notifications: Galette deactivates the webhook right away. Activate it again from its form when needed.

The **Deliveries** page of each webhook lists the last notifications, with their status, the last answer received, the number of attempts and the data sent:

* **Send a test event**: sends a ``webhook.ping`` event right away, and tells whether it was delivered. Handy to check the address and the signature check of the receiver,
* **Send again**: sends a notification again right away, failed or not, with the same ``webhook-id``.

.. image:: ../_styles/static/images/usermanual/webhook_deliveries.png
   :scale: 50%
   :align: center
   :alt: Webhook deliveries

Delivered and failed notifications are removed after 30 days, each time pending notifications are :ref:`processed in the background <webhooks_cron>`.

.. _webhooks_cron:

Sending in the background
=========================

Galette only stores notifications while it records a change, and sends them afterwards: a failing service never prevents a change from being recorded.

Per default, notifications are sent at the end of the request that recorded the change:

* when PHP runs with PHP-FPM, the page goes to the browser first, then every notification due is sent - those waiting for a new attempt included. Attempts are therefore made the next time something changes,
* otherwise, the page waits until the notifications of that change are sent, and those waiting for a new attempt are never sent again.

For regular attempts, schedule a cron task:

::

   */5  *  *  *  *  apache /usr/bin/php -f /var/www/galette/cron/webhooks.php

Or use the console command, :doc:`from the command line </command-line>`:

::

   $ php bin/console galette:webhooks:process

Then set ``pref_webhooks_cron`` from the :ref:`advanced configuration <advanced_config>`: Galette stops sending at the end of requests, and leaves it all to the cron task.
