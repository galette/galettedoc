.. _postinstall:

*****************
Post installation
*****************

.. include:: /globals.rst
   :start-after: :orphan:

Various tasks
=============

Once Galette is properly installed, you still have a couple of things to do:

* remove write access to the ``config`` directory,
* check the ``data/ENABLE_INSTALL`` file is gone. Galette removes it on its own at the end of the installation, but it warns you instead of failing silently when it cannot - see :ref:`enabling the installer <enableinstaller>`.

.. _configpaths:

Configure paths
===============

Some galette paths may be changed from a configuration parameter, such as exports, photos, etc

By default, Galette provides all those directories inside installation directory. That way, if installation is located at ``/var/www/galette``, exports will be in ``/var/www/galette/data/exports``, photos in ``/var/www/galette/data/photos/``, and so on.
Default configuration is done in ``includes/sys_config/paths.inc.php`` file that should not be changed.

Instead, you may override some or all of the values in a ``config/local_paths.inc.php``, with paths you want declared as PHP constants. For example, to define a different path for photos:

   .. code-block:: php

      <?php
      define('GALETTE_PHOTOS_PATH', '/path/to/photos_dir/');
      ?>

All paths that originally resides in ``data`` directory must stay accessible read/write for the web server. All other directories should be set as read only, the web server should not have to write in them. Here is the complete list:

* `GALETTE_CONFIG_PATH` : path to Galette configuration files,
* `GALETTE_DATA_PATH` : path to Galette data directory,
* `GALETTE_LOGS_PATH` : Galette logs path, change it as you want,
* `GALETTE_CACHE_DIR` : caching directory, including compiled templates,
* `GALETTE_EXPORTS_PATH` : path to the directory to store CSV exports,
* `GALETTE_IMPORTS_PATH` : path to the directory that contains CSV files to import,
* `GALETTE_ATTACHMENTS_PATH` : path to attached documents in mailing,
* `GALETTE_DOCUMENTS_PATH` : path to the :ref:`documents <documents>` of the association,
* `GALETTE_FILES_PATH` : path to the dynamic files directory storage (from dynamic fields),
* `GALETTE_PHOTOS_PATH` : path to store members photos and logos,
* `GALETTE_TEMPIMAGES_PATH` : path to temporary images, such as captchas,
* `GALETTE_PLUGINS_PATH` : path to the plugins,
* `GALETTE_PLUGINS_DATA_PATH` : path where Galette remembers which plugins have been disabled.

.. _cron_tasks:

Scheduled tasks
===============

Some features need a script to run regularly, from your server's ``cron`` for instance:

* ``cron/reminder.php`` sends the :ref:`reminders <reminders>`,
* ``cron/mailing_queue.php`` sends :ref:`mailings spread over time <mailing_queue_cron>`,
* ``cron/webhooks.php`` sends the :ref:`webhooks notifications <webhooks_cron>`, when they are not sent at the end of the requests.

Data security
=============

You and your members will login to Galette, using a login and a password. You must be aware that those information are transmitted as is to the server; and someone may intercept and read them sniffing your exchanges.

This problem is recurrent when you have to send data over the internet, and this is why you must check if you are on a HTTPS secured page (your browser will tell you), when you enter any sensitive information such as login, passwords, credit card number, ...

And this is the same for Galette, you can use it along with SSL, no problem. All data that will be transmitted to the server will be a bit more confidential and secured :)

Since Galette 1.3.0, you can also ask for :ref:`a second factor at login <pref_2fa>`, so that a password that leaked is not enough on its own.

.. note::

   Codes are computed from the current time: make sure your server clock is right, and kept right (NTP). A server drifting away refuses every code, without saying why.

   Before enabling a second factor on the super administrator account, check you can reach the :ref:`command line <cli_twofactor_reset>` or the database of your server. That account has no recovery codes, and :ref:`clearing its second factor <faq_2fa>` is done there.

   Which also means: a second factor protects the login form, not the server. Whoever can write in your database or in your configuration file can turn it off. Keep both out of reach.

.. _stored_secrets:

Stored secrets
==============

.. versionadded:: 1.4.0

Some secrets cannot be hashed like members passwords are, because Galette has to read them back: the SMTP password, the :ref:`second factors <pref_2fa>` and the signing secrets of :ref:`webhooks <webhooks>`. They are stored encrypted in the database, so a copy of the database is not enough to use them.

They are encrypted with a key, kept out of the database in the |phpfile| ``config/encryption.key`` file. The installer creates it, for a new installation as well as for an update, and you have nothing to configure. No additional PHP extension is required either; encryption is only faster with the ``sodium`` one.

.. warning::

   **Back up** ``config/encryption.key`` **along with your database.** Without the key, the secrets of a restored database cannot be read anymore, by anyone.

   Keep both copies in different places if you can: together, they give the secrets away.

The key can only be read by the user it belongs to, which is the one running PHP for your web server. Run the :doc:`command line <../command-line>` and the :ref:`scheduled tasks <cron_tasks>` as that same user, or they will not be able to read the secrets.

To check how secrets are stored on your instance, use the :ref:`command line <cli_secrets>`, or the **Secrets** part of the system information page. Both also tell when any user of the server can read the configuration file or the key: restrict their permissions if your hosting allows it.

.. _lost_encryption_key:

If the key is lost
------------------

Restore ``config/encryption.key`` from a backup if you have one: everything works again at once. Otherwise, remove the file if it is still there but damaged. Galette creates a new key the next time a secret is stored, as long as it can write in the ``config`` directory. Secrets then have to be set again:

* **SMTP password**: enter it again in the :ref:`email settings <pref_email>`,
* **Second factors**: codes are still asked for, but none is accepted. Reset the one of the super administrator :ref:`from the command line <cli_twofactor_reset>`, and those of members :ref:`from their page <member_2fa_reset>`; they can then enable a new one,
* **Webhooks**: generate a new signing secret for each :ref:`webhook <webhooks>`, and give it to the service receiving the notifications.

.. _provided_secrets:

Passwords provided by the server
--------------------------------

.. versionadded:: 1.4.0

If you manage your server, or run Galette in a container, the database and SMTP passwords can be provided by environment variables. Galette then does not need to store them. This is optional.

For each password, set one of these variables:

* **Database password**: ``GALETTE_DB_PASSWORD``, or ``GALETTE_DB_PASSWORD_FILE``,
* **SMTP password**: ``GALETTE_SMTP_PASSWORD``, or ``GALETTE_SMTP_PASSWORD_FILE``.

The first one holds the password itself. The one ending with ``_FILE`` holds the path of a file containing the password, which suits Docker secrets for example. When both are set, the first one is used.

With PHP-FPM, variables are set in the pool configuration:

::

   env[GALETTE_DB_PASSWORD_FILE] = /run/secrets/galette_db
   env[GALETTE_SMTP_PASSWORD_FILE] = /run/secrets/galette_smtp

A provided password always takes precedence over a stored one, and its field is disabled in the settings and in the installer. Once the database password is provided, you can remove the ``PWD_DB`` line from |phpfile| ``config/config.inc.php``.

.. note::

   The command line and the scheduled tasks do not go through your web server: set the same variables for them too.

   If the file cannot be read, Galette does not fall back on the stored password: the connection fails, and the reason is written in the logs.
