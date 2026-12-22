************
Command line
************

.. versionadded:: 1.1.4

Galette now proposes a command line interface to manage some tasks. This is accessible through the ``bin/console`` script, from the :ref:`installation directory <installationdir>`:

::

    $ cd /var/www/galette-1.4.0
    $ php bin/console
    Galette v1.4.0

    Usage:
      command [options] [arguments]

    Options:
      -h, --help            Display help for the given command. When no command is given display help for the list command
          --silent          Do not output any message
      -q, --quiet           Only errors are displayed. All other output is suppressed
      -V, --version         Display this application version
          --ansi|--no-ansi  Force (or disable --no-ansi) ANSI output
      -n, --no-interaction  Do not ask any interactive question
      -v|vv|vvv, --verbose  Increase the verbosity of messages: 1 for normal output, 2 for more verbose output and 3 for debug

    Available commands:
      checks               Check Galette requirements
      completion           Dump the shell completion script
      cron                 Run the scheduled tasks: reminders, mailings, webhooks, and those of plugins
      help                 Display help for a command
      install              Install Galette
      list                 List commands
      status               Tell what is enabled on this instance, and what needs attention
     api
      api:disable          Disable the REST API; tokens and applications are kept
      api:enable           Enable the REST API
      api:status           Tell whether the REST API is enabled
      api:token:create     Create an API token for a member
      api:token:list       List API tokens
      api:token:revoke     Revoke an API token
     cache
      cache:clear          Clear Galette cache, or some of its parts only
     feature
      feature:disable      Turn off experimental features
      feature:enable       Turn on an experimental feature
      feature:status       List all feature flags and their status
     mailing
      mailing:process      Process the pending mass mailing queue, respecting configured limits
     oauth
      oauth:import-plugin  Import the applications of the OAuth2 plugin
      oauth:key:rotate     Replace the key OpenID Connect identity tokens are signed with
     openid
      openid:disable       Disable signing in on other sites with OpenID Connect; applications are kept
      openid:enable        Enable signing in on other sites with OpenID Connect
     plugins
      plugins:disable      Disable Galette plugins
      plugins:enable       Enable Galette plugins
      plugins:install-db   Install Galette plugins database
      plugins:list         List existing Galette plugins
     secrets
      secrets:encrypt      Encrypt the secrets still stored in clear, such as the SMTP password
      secrets:status       Tell how secrets such as the SMTP password are stored
     sessions
      sessions:close       Sign everybody out: every session is closed at its next request
     superadmin
      superadmin:password  Change the super administrator password
     twofactor
      twofactor:reset      Reset two-factor authentication of the super administrator or of a member
      twofactor:suspend    Stop asking for a second factor for a few hours, on the whole instance
     webhooks
      webhooks:disable     Stop sending webhooks on the whole instance; notifications are kept
      webhooks:enable      Send webhooks to external services
      webhooks:process     Send pending webhooks deliveries, and retry failed ones that are due

Commands of :ref:`plugins <plugins>` are listed along, in a group named after the plugin, such as ``objectslend:reminders``.

The script finds Galette from its own location, not from the current directory: it can be run from anywhere, from a scheduled task for example, as ``php /var/www/galette/bin/console``. If the ``galette`` directory has been renamed and several directories next to it hold Galette, set the ``GALETTE_DIR`` environment variable to the one to use.

Commands meant for developers are grouped under ``dev:``, such as ``dev:seed-fixtures``. They are not described here, and are hidden from the list, except in a Git checkout of Galette; they can be run anyway.

.. versionchanged:: 1.4.0

   Commands are no longer prefixed with ``galette:``: ``galette:plugins:list`` is now ``plugins:list``, for example. The former names still work, with a warning; update your scripts and scheduled tasks. A few commands have been renamed as well:

   * ``galette:mailing:process-queue`` is now ``mailing:process``,
   * ``galette:compile-locales`` is now ``dev:compile-locales``,
   * ``galette:check-routes`` is now ``dev:routes``,
   * ``galette:headers:check`` is now ``dev:headers``,
   * ``galette:seed-fixtures`` is now ``dev:seed-fixtures``,
   * ``galette:twig-cache`` is now ``dev:twig-cache``,
   * ``galette:twig-pot-references`` is now ``dev:pot-references``.

You can obtain help for a specific command by using the ``help`` command:

::

    $ php bin/console help checks

Requirements check
==================

This only check for Galette prerequisites, and has no specific arguments.

.. note::

    On some systems, PHP configuration may differ between cli and web; therefore it's recommended to check for requirements from the web script ``compat_test.php``.

.. _cli_status:

Status
======

.. versionadded:: 1.4.0

Tells at a glance what is enabled on the instance, and whether something needs attention:

::

    $ sudo -u apache php bin/console status

    Galette status
    ==============

     --------------------------- -----------------------------------------------------------------------
      Version                     v1.4.0
      REST API                    enabled
      Webhooks                    disabled
      Sign in on other sites      enabled
      Two-factor authentication   asked for
      Secrets                     encrypted with the current key
      Experimental features       none
      Plugins                     3 active out of 4: plugin-activities, plugin-events, plugin-objectslend
     --------------------------- -----------------------------------------------------------------------

Each line is detailed by its own command: ``api:status``, ``secrets:status``, ``feature:status``, ``plugins:list``... Run it as the user of the web server, like ``secrets:status``: the command fails when :ref:`stored secrets <cli_secrets>` need attention, so it can be used for monitoring.

Install
=======

This command obviously installs Galette :)

::

    $ php bin/console help install
    Description:
      Install Galette

    Usage:
      install [options]

    Options:
          --dbtype=DBTYPE        Database type (mysql, pgsql)
          --dbhost=DBHOST        Database hostname or IP address
          --dbport=DBPORT        Database port
          --dbname=DBNAME        Database schema name
          --dbprefix[=DBPREFIX]  Database table prefix
          --dbuser=DBUSER        Database user
          --dbpass[=DBPASS]      Database password
          --admin=ADMIN          Administrator username
          --password=PASSWORD    Administrator password
          --ignore-config        Ignore existing configuration file
      -w, --write-config         Write configuration file (incompatible with --ignore-config)
      -h, --help                 Display help for the given command. When no command is given display help for the list command
      -q, --quiet                Do not output any message
      -V, --version              Display this application version
          --ansi|--no-ansi       Force (or disable --no-ansi) ANSI output
      -n, --no-interaction       Do not ask any interactive question
      -v|vv|vvv, --verbose       Increase the verbosity of messages: 1 for normal output, 2 for more verbose output and 3 for debug

By default, the script will check for an existing configuration file, you can ignore that using the ``--ignore-config`` option.

The configuration file is only written with the ``--write-config`` option. Use it for a new installation, unless you write ``config/config.inc.php`` yourself; it cannot be combined with ``--ignore-config``.

Required options that have not been provided on script call will be asked interactively.

::

    $ php bin/console install -vvv
    Welcome to Galette installer!
    =============================

    Using existing configuration for database type
    Using existing configuration for database name
    Using existing configuration for database prefix
    Using existing configuration for database host
    Using existing configuration for database port
    Using existing configuration for database user
    Using existing configuration for database password

     Superadmin name [admin]:
     >

     Superadmin password:
     >

     ------------- --------------
      Database information
      Type          mysql
      Name          galette
      Prefix        galette_
      Host          localhost
      Port          3306
      User          galette
      Password      ********
     ------------- --------------
      Superadmin information
      Name          admin
      Password      *****
     ------------- --------------


     [WARNING] Configuration file already exists and matches the provided database information.
               All existing data will be lost if you continue.


     Do you want to continue? (yes/no) [no]:
     >

.. _cli_superadmin_password:

Super administrator password
============================

.. versionadded:: 1.3.0

The super administrator password is normally changed from **My account**, then **My information**, or from the :ref:`advanced configuration <advanced_config>` page. Both require to be logged in, which is of little help the day the password is lost: the super administrator is not a member, so it cannot use the *forgotten password* form either.

This command is the way back in. It runs on the machine hosting Galette, and that access stands as the authentication.

::

    $ php bin/console help superadmin:password
    Description:
      Change the super administrator password

    Usage:
      superadmin:password

    Options:
      -h, --help            Display help for the given command. When no command is given display help for the list command
          --silent          Do not output any message
      -q, --quiet           Only errors are displayed. All other output is suppressed
      -V, --version         Display this application version
          --ansi|--no-ansi  Force (or disable --no-ansi) ANSI output
      -n, --no-interaction  Do not ask any interactive question
      -v|vv|vvv, --verbose  Increase the verbosity of messages: 1 for normal output, 2 for more verbose output and 3 for debug

There is no option to pass the password with: it is only ever read from a hidden prompt, so that it does not end up in your shell history nor in the process list of the machine. It is asked twice, and the two answers must match.

::

    $ php bin/console superadmin:password

    Change the super administrator password
    =======================================

     Super administrator login: admin

     New password:
     >

     Confirm new password:
     >

     [OK] Super administrator password has been changed.

The login is displayed so you know which account you just changed, but the command does not touch it. Change it from **My account**, then **My information**, as usual.

The new password must satisfy the :ref:`password rules <password_rules>` of your instance, exactly as it would from the web interface.

.. _cli_twofactor_reset:

Two-factor authentication reset
===============================

.. versionadded:: 1.3.1

The super administrator has no recovery codes, and nobody above it to reset its :ref:`second factor <pref_2fa>` from the interface. This command is the way back in when its device is lost; like ``superadmin:password``, it runs on the machine hosting Galette, and that access stands as the authentication.

::

    $ php bin/console help twofactor:reset
    Description:
      Reset two-factor authentication of the super administrator or of a member

    Usage:
      twofactor:reset [options]

    Options:
          --login=LOGIN     Login of the member to reset; the super administrator when omitted
          --clock           Keep the second factor, only forget the last used code (after the server clock went backwards)
          --force           Do not ask for confirmation (required to run unattended)
      [...]

Without option, the command removes the second factor of the super administrator, which then logs in with its password alone:

::

    $ php bin/console twofactor:reset

    Reset two-factor authentication
    ===============================

     Account: admin

     Remove the second factor of this account? It will log in with its password alone. (yes/no) [no]:
     > yes

     [OK] Two-factor authentication has been reset.

* ``--login`` targets a member instead, by its login (not its email address); its recovery codes are dropped as well. Administrators and staff members can already do the same :ref:`from the member page <member_2fa_reset>`, the command is there for when nobody can log in to do so.
* ``--clock`` keeps the second factor, and only forgets the last code accepted for the account. This is what is needed after :ref:`the server clock went backwards <faq_2fa>`.

Whatever the case, a lock on the account after too many wrong codes is lifted too, and the reset is recorded in the history.

The command asks for confirmation; pass ``--force`` to run it without a terminal.

.. versionchanged:: 1.4.0

   ``--policy-off`` has been removed, along with the policy it selected; :ref:`suspending the second factor <cli_twofactor_suspend>` replaces it.

.. _cli_twofactor_suspend:

Two-factor authentication suspension
====================================

.. versionadded:: 1.4.0

When nobody can give a code the server accepts -- its clock drifted, an update went wrong -- resetting every account one after the other is the wrong tool: each member would have to enable a second factor again. This command stops asking for codes on the whole instance for a while instead, and keeps every second factor in place.

::

    $ php bin/console help twofactor:suspend
    Description:
      Stop asking for a second factor for a few hours, on the whole instance

    Usage:
      twofactor:suspend [options]

    Options:
          --hours=HOURS     How long the suspension lasts, from 1 to 72 hours [default: 24]
          --resume          End the running suspension now
      [...]

::

    $ php bin/console twofactor:suspend --hours=4

    Suspend two-factor authentication
    =================================

     [OK] Two-factor authentication is suspended until 2026-11-28 13:00:00: members log in with their password alone.

     Run this command again with --resume to end it sooner.

While it runs, everybody logs in with their password alone, the super administrator included, and nobody is sent to enable a second factor, whatever the :ref:`policy <pref_2fa>`. Administrators and staff members are reminded of it by a **Two-factor suspended** banner.

The suspension ends on its own: codes are asked for again without anybody having to do anything, so it cannot be forgotten. ``--resume`` ends it sooner, once the cause is fixed. It never changes the policy of the instance, and both the suspension and its end are recorded in the history.

.. _cli_secrets:

Stored secrets
==============

.. versionadded:: 1.4.0

:ref:`Secrets such as the SMTP password <stored_secrets>` are stored encrypted. ``secrets:status`` tells whether everything is in order, without ever displaying a secret. Run it as the user of your web server, the only one able to read the encryption key:

::

    $ sudo -u apache php bin/console secrets:status

    Stored secrets
    ==============

     ------------------------- ---------------------------------------------------
      Encryption key            /var/www/galette/config/encryption.key (1a2b3c4d)
      Sodium                    extension
      Provided by environment   none
     ------------------------- ---------------------------------------------------

     ------------------------ ---------- ------------
      Secrets                  In clear   Unreadable
     ------------------------ ---------- ------------
      Preferences              0          0
      Members second factors   0          0
      Webhooks                 0          0
     ------------------------ ---------- ------------

     [OK] Every secret is encrypted with the current key.

* **In clear** counts the secrets that are not encrypted yet,
* **Unreadable** counts those encrypted with another key: restore it, or see :ref:`what to do when the key is lost <lost_encryption_key>`,
* **Provided by environment** lists the :ref:`passwords provided by the server <provided_secrets>`.

The command fails when there is no valid key, or when a secret is in clear or unreadable, so it can be used for monitoring.

``secrets:encrypt`` encrypts the secrets still in clear. The update to Galette 1.4 already does it: you only need this command if the key could not be created at that time.

::

    $ sudo -u apache php bin/console secrets:encrypt

.. _cli_features:

Experimental features
=====================

.. versionadded:: 1.4.0

:ref:`Experimental features <experimental_features>` can be turned on and off from the command line as well as from the advanced configuration page. ``feature:status`` lists them with their status, ``feature:enable`` turns one on, along with the features it requires, and ``feature:disable`` turns one off, along with the features that require it; ``--all`` turns them all off:

::

    $ php bin/console feature:enable two-factor-required
    $ php bin/console feature:disable --all

A feature declared in the ``GALETTE_FEATURE_FLAGS`` constant cannot be changed from there.

.. _cli_locales:

Translations
============

Translations are compiled into files Galette reads. Release archives ship them compiled; from a Git checkout, or after changing a translation file, compile them with:

::

    $ php bin/console dev:compile-locales

Only outdated files are compiled again, unless ``--force`` is passed. A plugin directory can be given to compile the translations of that plugin only.

.. _cli_cron:

Scheduled tasks
===============

.. versionadded:: 1.4.0

Some work is done in the background: sending :ref:`reminders <reminders>`, draining the :ref:`mailing queue <mailing_queue_cron>`, sending :ref:`webhooks <webhooks_cron>`, and the tasks of plugins, such as the reminders of the Objects Lend plugin. The ``cron`` command runs all of them; a single cron task is enough for the whole instance:

::

   */5  *  *  *  *  apache /usr/bin/php /var/www/galette/bin/console cron

Use the user of your web server, ``apache`` or ``www-data`` depending on your system. Each task decides by itself what is due, so running the command often sends nothing twice: reminders still go out once, and webhooks are attempted again only when their time has come.

The command stays silent unless something failed, so cron only writes to you when there is a reason to. A failing task does not prevent the others from running, and the command ends in error once they all ran. ``-v`` tells what each task did.

Members are not emailed in the middle of the night: membership reminders wait for the hour set in the :ref:`email preferences <pref_email>`, 08:00 by default, and the reminders of the Objects Lend plugin for the one set in its own preferences. The hour is the one of the server, as set by the ``date.timezone`` setting of PHP. ``--now`` sends what is due at once, whatever the time:

::

    $ php bin/console cron --only=reminders --now

Two runs never overlap: when a run lasts longer than the interval, the next one stops at once and reports it.

``--list`` shows the tasks, those of plugins included, and ``--only`` runs one of them:

::

    $ php bin/console cron --list
     ----------------------- ------------------------------------------------------------------------------
      Task                    Description
     ----------------------- ------------------------------------------------------------------------------
      reminders               Send due membership reminders
      mailing                 Send the pending mass mailing queue, respecting configured limits
      webhooks                Send pending webhooks deliveries, and retry failed ones that are due
      objectslend:reminders   Remind borrowers of objects expected back tomorrow, and tell about late ones
     ----------------------- ------------------------------------------------------------------------------

    $ php bin/console cron --only=webhooks -v

Reminders and the mailing queue need the address of your instance, since there is no incoming request to guess it from: set ``pref_galette_url`` from the :ref:`advanced configuration <advanced_config>`, or keep the ``GALETTE_URI`` constant.

The scripts of the ``cron`` directory, and the commands below, still work; there is no need to schedule them along with the ``cron`` command.

.. _cli_mailing_queue:

Mailing queue
=============

.. versionadded:: 1.3.0

When :ref:`sending limits <mail_throttling>` are configured, mass mailings and reminders are queued rather than sent in one go. This command drains what is pending:

::

    $ php bin/console mailing:process

     [WARNING] Spreading a sending over time is an alpha feature: it works, but it
               has seen little use. Watch what actually reaches your members, and
               report anything odd.

     Process the pending queue now? (yes/no) [no]:
     > yes

     [OK] Mailing queue processed: 120 sent, 0 failed.

Nothing is sent until that question is answered. Pass ``--force`` to skip it, which is what an unattended run needs: without it, a non-interactive call has no way to confirm and stops with an error rather than send.

::

    $ php bin/console mailing:process --force

For more complete documentation, see :ref:`draining the mail queue <mailing_queue_cron>`, and the :ref:`progress page <mailing_queue>` it drains alongside.

.. _cli_cache_clear:

Cache
=====

.. versionadded:: 1.4.0

The cache can be cleared from the :ref:`advanced configuration <advanced_config_cache>` page. This command does the same from the machine hosting Galette, and can also clear one cache at a time.

Files are removed as the user running the command. Run it as the user of the web server, ``apache`` or ``www-data`` depending on your system, or the web server may then be unable to remove or rewrite them:

::

    $ sudo -u apache php bin/console cache:clear

     [OK] Cache has been cleared.

     ! [NOTE] Some caches are only cleared when named, see --list: nominatim,
     !        telemetry, pdf_contribs, debugbar, old_versions.

Without argument, the command clears what the advanced configuration page clears. ``--list`` shows every cache, what it holds, and whether it is cleared by default:

::

    $ sudo -u apache php bin/console cache:clear --list
     -------------- -------------------- ------- ----------- ---------------------
      Cache          Cleared by default   Files   Size        Last change
     -------------- -------------------- ------- ----------- ---------------------
      templates      yes                  412     6.12 Mo     2026-11-24 18:02:11
      htmlpurifier   yes                  3       1.08 Mo     2026-11-20 09:14:52
      nominatim      no                   57      214.2 Ko    2026-11-23 21:40:05
      releases       yes                  1       2.11 Ko     2026-11-24 08:00:13
      news           yes                  1       18.4 Ko     2026-11-24 08:00:14
      telemetry      no                   1       10 octets   2026-11-01 10:12:48
      darkcss        yes                  1       96.3 Ko     2026-11-22 16:31:27
      printlogo      yes                  0       0 octets
      pdf_contribs   no                   0       0 octets
      debugbar       no                   0       0 octets
      other          yes                  0       0 octets
      old_versions   no                   1284    42.1 Mo     2026-09-30 11:05:42
     -------------- -------------------- ------- ----------- ---------------------

Name one or several caches to clear only them, including those that are not cleared by default:

::

    $ sudo -u apache php bin/console cache:clear nominatim old_versions

     [OK] Cache cleared: nominatim, old_versions.

OPcache cannot be reset from here: the command line has an OPcache of its own, the one of the web server is only reset from the advanced configuration page.

.. _cli_webhooks:

Webhooks
========

.. versionadded:: 1.4.0

Sends the :ref:`webhooks <webhooks>` notifications that are due, new ones and those waiting for a new attempt:

::

    $ php bin/console webhooks:process

     [OK] Webhooks processed: 3 delivered, 1 to be retried, 0 failed.

At most 50 notifications are sent per run; ``--limit`` changes that number. For more complete documentation, see :ref:`sending webhooks in the background <webhooks_cron>`.

``webhooks:enable`` and ``webhooks:disable`` turn webhooks on and off for the whole instance, as the :ref:`setting <webhooks_enable>` does. Nothing is sent while they are off, and notifications are kept: once webhooks are enabled again, run ``webhooks:process`` to send them.

.. _cli_api:

REST API
========

.. versionadded:: 1.4.0

``api:enable`` and ``api:disable`` turn the :ref:`REST API <api>` on and off, as the setting does; tokens and applications are kept. ``api:status`` tells whether requests are answered: both the setting and the ``api`` :ref:`experimental feature <experimental_features>` must be on.

::

    $ php bin/console api:disable

:ref:`Tokens of the REST API <api_tokens>` can be managed from the command line as well. ``api:token:create`` creates one for the member whose login is given, and displays it once; ``--name`` tells what it is used for, and ``--expires`` sets an expiration date, such as ``2027-06-30`` or ``"+90 days"``:

::

    $ php bin/console api:token:create jdoe --name="Association website" --expires="+1 year"

``--allow-ip`` limits the token to an IP address or range; repeat it to allow several ones:

::

    $ php bin/console api:token:create jdoe --name="Association website" --allow-ip=192.0.2.10 --allow-ip=2001:db8::/32

``api:token:list`` lists the tokens, those of one member only with ``--login``, and ``api:token:revoke`` revokes the token whose identifier is given, as shown by the list.

.. _cli_openid:

Applications members sign in on
===============================

.. versionadded:: 1.4.0

``openid:enable`` lets members :ref:`sign in on other sites <openid_connect>`, and ``openid:disable`` stops it without deleting anything. The security parameters of the preferences do the same.

These commands, and the ``oauth:*`` ones below, only exist when the ``openssl`` PHP extension is loaded, see :ref:`prerequisites <prerequis>`.

``oauth:import-plugin`` imports the :ref:`applications of the OAuth2 plugin <openid_connect_plugin>`. With ``--dry-run``, it only tells what would be imported, and why some applications cannot be; ``--file`` tells where the ``config.yml`` file is, if it is not in the plugin directory:

::

    $ php bin/console oauth:import-plugin --dry-run

``oauth:key:rotate`` replaces the key Galette signs its answers to :ref:`other sites <openid_connect>` with. There is no need to run it, unless you think that someone else may have read your database and your configuration files. Sites get the new key by themselves.

.. _cli_plugins:

Plugins commands
================

You can list existing plugins using the ``plugins:list`` command:

::

    $ php bin/console plugins:list
    Galette plugins
    ===============

     * Galette Activities 1.2.1 (plugin-activities)
     * Galette Auto 2.2.0 (plugin-auto)
     * Galette Events 2.2.0 (plugin-events)
     * Galette OAuth2 3.1.0 (plugin-oauth2)
     * Galette Objects Lend 2.3.0 (plugin-objectslend) Need update
     * Galette Maps 2.1.0 (plugin-maps) Part of Galette now, can be removed

``--enabled`` and ``--disabled`` only list enabled or disabled plugins; ``--complete`` displays everything about each plugin, such as its description, its author, whether it has a database, and why it is disabled.

Available commands are:

* ``plugins:disable``: disable a plugin
* ``plugins:enable``: enable a plugin
* ``plugins:install-db``: install a plugin database, or update it when the plugin needs it

.. warning::

    Plugin database installation will remove any existing plugin tables! A plugin that needs an update keeps its data: only its update scripts are run.

For every plugin related command, you can precise which plugin(s) you want to act on, use the ``--all`` flag or either rely on interactive mode:

::

    $ php bin/console plugins:disable

    Galette plugins management
    ==========================

    Which plugins do you want to select?
      [*                ] All plugins
      [plugin-activities] Galette Activities
      [plugin-auto      ] Galette Auto
      [plugin-events    ] Galette Events
      [plugin-oauth2    ] Galette OAuth2
