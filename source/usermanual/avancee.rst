.. _man_avancees:

*****************
Experienced users
*****************

.. warning::

   Use only following instructions if you know what you are doing... "The management is not responsible for any case of [...]" :D

Adapt to your graphical chart
=============================

If you are comfortable with CSS stylesheets, you can adapt Galette CSS to fit your own colors. To achieve that, it is strongly discouraged to edit Galette CSS files, but rather the specific mechanism designed for that. Create a ``galette_local.css`` file in your ``webroot/themes/default`` directory with your styles, it will be automatically included.

Try to keep things as simple as possible. For example, if you want to change association name color (displayed under its logo, in the menu and on top of public pages), you will find in Galette the CSS rule `.ui.block.brand.header` that defines several parameters. Then, in your stylesheet, you will just need the following:

.. code-block:: css

   .ui.block.brand.header {
       color: red;
   }

This will be enough to display your association name in red. Note that local CSS file and all issues it may cause will not be taken into account by the Galette team, no support will be provided.

You also can override the print stylesheet, just create a ``galette_print_local.css`` file.

Add and change strings
======================

It is possible if needed to customize translated strings in Galette - without editing any Galette source file. Just create a ``galette_{mylang}_local_lang.php`` file (where `{mylang}` must be replaced with the language, like `fr_FR.utf8` or `en_US`) in the ``lang`` directory. This file must contain a simple PHP array with the original string (the one in Galette source code) as index.

As example,  we want to change the "Password" string on the login page in french, translated as `Mot de passe :`. The original string is `Password:` (see ``galette/templates/default/pages/index.html.twig``), its french translation is `Mot de passe :` and we want to replace it with `Secret :`; so we will create the ``galette_fr_FR.utf8_local_lang.php`` with the following contents:

.. code-block:: php

   <?php
   $lang['Password:'] = 'Secret :';
   return $lang;

Since Galette uses a cache system for translations, changes may not be visible immediately; you may have to restart PHP (or to clear cache). It is important to take the original string verbatim, punctuation included; and take care to escape single quotes (with a backslash) in all the strings.

You also can override langs for plugins using the same method, just place the file in plugins lang directory and name it ``{plugin}_{mylang}_local_lang.php`` where `{plugin}` is the routing name you can find in the ``_define.php`` file.

.. note:: This will work only if you use Galette translation features, and not with native gettext.

Change session lifetime
=======================

.. versionchanged:: 1.3.0

   The session lifetime is a setting stored in database, ``pref_session_timeout``, reachable from the :ref:`advanced configuration <advanced_config>` page. The ``GALETTE_TIMEOUT`` constant still works and still wins over it.

Per default, Galette will create session with default lifetime duration (and it seems browsers act differently in this case). Set ``pref_session_timeout`` from the :ref:`advanced configuration <advanced_config>` page to change it; the value is a number of seconds, and ``0`` means until the browser is closed.

If the ``GALETTE_TIMEOUT`` constant is still declared in :ref:`behavior configuration <behavior>`, it takes precedence and the setting shows as *locked*. Remove it from that file to manage the lifetime from the page.

.. _upload_sizes:

Change maximum upload size
==========================

.. versionadded:: 1.3.0

   Each kind of upload has a maximum size of its own, stored in database. It used to be a single value, the same for every one of them, that could only be changed by editing a Galette source file.

Every file Galette accepts has a maximum size, and each kind of upload carries its own setting, reachable from the :ref:`advanced configuration <advanced_config>` page. Values are a number of kilobytes:

* ``pref_upload_size_images``: member pictures, association logo and card logo - and the pictures of the plugins that rely on the same mechanism. Defaults to ``2048``,
* ``pref_upload_size_attachments``: files attached to an :ref:`e-mailing <emailing>`. Defaults to ``2048``,
* ``pref_upload_size_documents``: the documents of the association. Defaults to ``2048``,
* ``pref_upload_size_imports``: the CSV files handed to the members import. Defaults to ``2048``,
* ``pref_upload_size_dynamic_files``: the files stored in a :ref:`dynamic field <dynamic_fields>` that declares no size of its own. A field that declares one uses it instead. Defaults to ``1024``.

Limits are in kilobytes; and displayed in the unit that fits, so the ``2048`` above reads as *2 Mo*.

.. warning::

   PHP has the last word. A file bigger than ``upload_max_filesize``, or a form bigger than ``post_max_size``, never reaches Galette whatever these settings say, and both are counted in a couple of megabytes in most PHP installations. Raise them in your ``php.ini`` first, otherwise the only thing you get is an error Galette never sees.

Attachments deserve a thought of their own before you raise them: a heavy file is sent to **every** recipient of the mailing, it weighs on your own mail server as much as on theirs, and it makes the message more likely to be taken for spam. A link to the file is often a better idea than the file itself.


.. _upload_extensions:

Change allowed file extensions
==============================

.. versionadded:: 1.4.0

Documents, files attached to an :ref:`e-mailing <emailing>` and files stored in a :ref:`dynamic field <dynamic_fields>` are only accepted when their extension is in the list set by ``pref_upload_extensions``, reachable from the :ref:`advanced configuration <advanced_config>` page.

Extensions are separated by spaces, without their dot. The default list holds office documents, pictures, text and zip archives:

.. code-block:: text

   pdf odt ods odp odg doc docx xls xlsx ppt pptx rtf txt csv jpg jpeg png gif webp zip

Add the extensions your association needs, or remove those it does not want to receive. An empty list lets any extension in.

Member pictures, logos and CSV imports are not concerned: they keep the fixed list of formats they can work with.

.. warning::

   Files a web server could run, such as ``.php`` ones, are always refused, whatever the list says. Adding such an extension to the list is refused as well.


.. _proxy_ip:

Log IP addresses behind a proxy
===============================

If your Galette instance is behind a proxy, IP address stored in history will be the proxy one, and not the user one :(

.. versionchanged:: 1.3.0

   The proxy depth is a setting stored in database, ``pref_x_forwarded_for_index``, reachable from the :ref:`advanced configuration <advanced_config>` page. The ``GALETTE_X_FORWARDED_FOR_INDEX`` constant still works and still wins over it.

To fix that, set ``pref_x_forwarded_for_index`` from the :ref:`advanced configuration <advanced_config>` page. Each proxy server appends its own address to the header, and the value is the position to read from the **end** of the list, starting at ``1``. So ``1`` is what you want behind a single reverse proxy, and ``0`` - the default - disables the lookup entirely.

.. warning::

   For security reasons, leave it to ``0`` if your instance is not behind a proxy! Anyone could otherwise send an ``X-Forwarded-For`` header of their own and have it logged in place of their address.

If the ``GALETTE_X_FORWARDED_FOR_INDEX`` constant is still declared in :ref:`behavior configuration <behavior>`, it takes precedence and the setting shows as *locked*.

.. _frame_ancestors:

Display Galette in another site
===============================

.. versionadded:: 1.4.0

By default, browsers refuse to display Galette inside a frame (an ``<iframe>``) of another website. This protects your users from *clickjacking*, where a hostile page hides Galette under its own buttons to make them click without knowing it.

To embed Galette pages in the website of your association - the public members list, or the subscription form - set ``pref_csp_frame_ancestors`` from the :ref:`advanced configuration <advanced_config>` page. The value lists the sites allowed to display Galette, separated by spaces:

* ``'self'``: Galette itself. This is the default, keep it in the list,
* ``https://www.example.org``: a website, with its scheme. A port can be added: ``https://www.example.org:8443``,
* ``https://*.example.org``: every sub-domain of a website,
* ``'none'``: no website at all, not even Galette. It must be used alone.

For instance, ``'self' https://www.my-association.org`` lets the website of your association embed Galette. The quotes around ``'self'`` and ``'none'`` are required.

.. warning::

   Only list websites you trust: a website allowed here can display Galette pages to your logged in users.

If the ``GALETTE_CSP_FRAME_ANCESTORS`` constant is declared in :ref:`behavior configuration <behavior>`, it takes precedence and the setting shows as *locked*.

.. _csp_enforce:

Script protection
=================

.. versionadded:: 1.4.0

Galette tells browsers which scripts its pages are allowed to run, and which sites they may load contents from or send data to: this is its *Content Security Policy*. A script injected in a page by an attacker is not part of that list; the browser refuses to run it, and it cannot send your members data elsewhere.

The ``pref_csp_enforce`` setting, on the :ref:`advanced configuration <advanced_config>` page, sets how strict browsers are:

* on, the default: scripts and sites that are not allowed are blocked,
* off: they are not blocked, browsers only report them. Protection against framing by other websites, described above, still applies.

Whatever the mode, each problem met by a browser is written to Galette logs, as a warning starting with ``CSP violation`` - or ``CSP violation (report only)`` when the setting is off.

If a page stops working, for instance after an upgrade to 1.4.0, look for these warnings in the logs:

* a site used by your ``tracking.js`` file must be :ref:`declared <external_stats>`,
* a plugin may not be ready yet: update it, or tell its authors which page fails and the warning you got.

.. warning::

   Turning the setting off removes a protection for all your users. Only do it to keep Galette working while you fix the cause, and turn it back on as soon as possible.

While the setting is off, the super administrator is reminded of it on the dashboard.

Administrators are reminded of it as well, even though only the super administrator can turn the setting back on.

If the ``GALETTE_CSP_ENFORCE`` constant is declared in :ref:`behavior configuration <behavior>`, it takes precedence and the setting shows as *locked*.

.. _external_stats:

External stats
==============

.. versionadded:: 0.9

Many statistics platforms rely on an extra  Javascript block to work. You can create a ``tracking.js`` file under ``webroot/themes/default`` directory, it will be automatically included.

Galette uses Javascript to work. If the code you add in the ``tracking.js`` file is incorrect, this may break Galette!

.. versionadded:: 1.4.0

Galette restricts the sites its pages can load scripts from or send data to, so that a malicious script injected in a page can neither run nor send data elsewhere. The statistics platform your ``tracking.js`` file talks to must therefore be declared: set ``pref_csp_external_sources`` from the :ref:`advanced configuration <advanced_config>` page, with the address of the platform, such as ``https://stats.my-association.org``. Several addresses can be set, separated by spaces; ``https://*.example.org`` stands for every sub-domain of a website.

Only list services you trust: the code they serve runs in Galette pages, with the rights of the logged in user.

If the ``GALETTE_CSP_EXTERNAL_SOURCES`` constant is declared in :ref:`behavior configuration <behavior>`, it takes precedence and the setting shows as *locked*.

.. _csv_exports:

CSV exports
===========

.. versionchanged:: 1.0.0

   You can setup parameted exports with a `YAML <https://yaml.org/>`_ file instead of an XML one.

Galette provides a parameted CSV exports system. Only one parameted export is provided, but you can add your own to the ``config/exports.yaml`` file.

.. note::

   Legacy XML configuration file is still supported; if a duplicate identifier is found, YAML file takes precedence.

Let's examine existing "cotisations" parameted export:

.. code-block:: yaml

    - cotisations:
      # Model: List all cotisations amounts, begin and end dates with adherent name and town
      name: Cotisations
      description: Export de l'état des cotisations pour l'ensemble des adhérents
      filename: galette_cotisations.csv
      query: |-
        SELECT nom_adh, prenom_adh, ville_adh, montant_cotis, date_debut_cotis, date_fin_cotis
          FROM galette_cotisations
          INNER JOIN galette_adherents
            ON (galette_cotisations.id_adh=galette_adherents.id_adh)
      headers:
        - Name
        - Surname
        - Town
        - Amount
        - Begin date
        - End date
      separator: ;
      quote: \"

* each array entry is a unique identifier, lowercase without spaces or special character
* `name` and `description` are mandatory as used to display each parameted export in the user interface
* `filename` sets the filename for output file
* `query` is the query to execute, it's mandatory. There is no other limitation than the SQL engine ones, except you cannot send them any parameters
* `headers` manages columns titles:

  * like in the above example, an array of columns titles of your own
  * if not present, Galette fields names will be exported. You can use named columns in your SQL query (``SELECT nom_adh AS "Column title" FROM ...``)
  * set to false (``headers: false``) to disable column headers output

* `separator` is the CSV separator that will be used. Possible values are:

  * semicolon (``;``) - default
  * comma (``,``)
  * tabulation character (``\t``)

* `quote` either double quote - default - or simple quote character
* to disable an export, you can add ``inactive: true``

.. _admintools:

Administration tools
====================

.. warning::

   All the admin tools operations are destructive, use them with caution, and **make sure you did a database backup** before!

There are a few tools provided for Galette admin that permits to:

* **reinitialize mailings contents** will reset all emails contents to default values,
* **reinitialize fields configuration** will reset all members core fields to their default value. This does not imply dynamic fields,
* **reinitialize PDF models** will reset all PDF models to default values,
* **generate empty logins and passwords** those information are required to improve security, but sometimes missing (if you import a CSV for example). This feature will set random values as login and password fields that would be empty in database.
* **Fix dynamic fields dates format** will convert all dynamic fields dates to the new format (see :ref:`dynamic fields <dynamic_fields>`).

.. _mailing_queue_cron:

Draining the mail queue
=======================

.. versionadded:: 1.3.0

.. warning::

   Use **one** drainer at a time!

   Nothing prevents two of them from picking the same pending recipients at the same moment, message would be sent twice - and that could cause other errors anyway.

As soon as an hourly or daily :ref:`sending limit <mail_throttling>` is set, Galette stops sending mass mailings and reminders in a single page load. It queues one entry per recipient in database, and drains that queue progressively.

The progress page does it from your browser, which is enough most of the time, but it requires that page to stay open. Two other drainers are provided, and neither needs anybody to be logged in.

A cron script, next to the reminders one:

::

   */15  *  *  *  *  apache /usr/bin/php -f /var/www/galette/cron/mailing_queue.php

And a console command, :doc:`from the command line </command-line>`:

::

   $ php bin/console galette:mailing:process-queue

The command asks for confirmation before sending anything, since the feature is still in alpha. Add ``--force`` to skip the question, which is what a cron entry calling the command would need.

Both send batch after batch, waiting the configured delay between two messages, until the queue is empty or the quota is reached. They stop rather than wait for the quota window to open again, so what is left goes out on the next run: calling them regularly is the whole point.

.. note::

   Like the reminders script, ``cron/mailing_queue.php`` needs the address of your instance, since it runs with no incoming request to guess it from. Set ``pref_galette_url`` from the :ref:`advanced configuration <advanced_config>`, or keep the ``GALETTE_URI`` constant.

.. _advanced_config:

Advanced configuration
======================

.. versionadded:: 1.3.0

The settings form only shows a curated set of settings. The **Configuration > Advanced configuration** entry lists them **all**, one row per setting, including those that have no place on the form and those that used to be reachable only by editing a PHP file.

.. warning::

   This page can break your installation, be very careful. Values are checked, but a setting that is perfectly valid can still be wrong for your instance, and nothing asks you to confirm before storing it.

.. image:: ../_styles/static/images/usermanual/advanced_config.png
   :scale: 50%
   :align: center
   :alt: Galette advanced configuration

Only the super administrator can reach the page, and the password is asked again before it opens. The confirmation is remembered for fifteen minutes; after that, or after a new login, it is asked again.

.. image:: ../_styles/static/images/usermanual/advanced_config_confirm.png
   :scale: 50%
   :align: center
   :alt: Password asked before the advanced configuration page opens

Settings are saved **one at a time**: each row has its own **Save** button, and a **Reset to default** button appears as soon as the value differs from the one Galette ships with. Nothing is submitted for the whole page, so a mistake on one row cannot take the others with it.

A value goes through the very same checks as the settings form, and is refused with the same messages: a number outside its bounds, a malformed email address, but also a change that would break a rule *between* settings, such as setting both a membership extension and a fixed beginning of membership.

A search field above the table filters the rows on the setting name.

Each row carries a status, also recalled in the page legend:

* **default**: never changed, the value Galette ships with,
* **modified**: changed from the default, here or from the settings form. It can be reset,
* **read-only**: Galette maintains this value itself, such as a generated identifier or a date it records. It is shown for information only,
* **secret**: a password or a token. Its value is never displayed, only whether one is set, and it is changed from the settings form,
* **locked**: a constant declared in :ref:`behavior.inc.php <behavior>` takes precedence over the stored value. Remove it from that file to manage the setting from here,
* **unknown**: a row found in database that Galette does not describe. It may come from an older version or from a plugin. It is displayed, never edited.
* a plugin name: the setting is declared by that plugin rather than by Galette. Once the plugin is deactivated, the setting becomes **unknown** again, and keeps its value until the plugin comes back.

A setting can also carry an **alpha** label, on top of its status. It drives a feature that has not been through a release yet: it works, but it has seen little use. Try it on a test instance before your production one, and `report what you find <https://github.com/galette/galette/issues/new/choose>`_.

.. image:: ../_styles/static/images/usermanual/advanced_config_legend.png
   :scale: 50%
   :align: center
   :alt: The statuses a setting can carry

A setting only shows an input when it can be edited from there. In the example below, ``pref_x_forwarded_for_index`` is locked by a constant and only displays what applies, while ``pref_session_timeout``, right after it, is editable:

.. image:: ../_styles/static/images/usermanual/advanced_config_locked.png
   :scale: 50%
   :align: center
   :alt: A locked setting, and an editable one

The **Constants** tab lists the constants ``behavior.inc.php`` understands, whether each one is currently declared, and what it is set to. It is there so you can see how the instance is configured without opening the file. A constant a setting now replaces only appears in that table while it is declared, along with a link to the setting it overrides.

.. image:: ../_styles/static/images/usermanual/advanced_config_constants.png
   :scale: 50%
   :align: center
   :alt: Constants behavior.inc.php understands

.. _experimental_features:

Experimental features
---------------------

Some features are complete, but new enough to stay off until you decide to try them. The **Experimental features** tab lists them, with what each one requires: **Enable** turns one on for the whole instance, **Disable** turns it off again. The tab is only displayed when Galette offers such features; the only one for now is ``two-factor-required``, which offers the :ref:`compulsory two-factor authentication policies <pref_2fa>`.

A feature declared in the ``GALETTE_FEATURE_FLAGS`` constant (see :ref:`behavior configuration <behavior>`) is shown as *locked*, and can only be changed there. The ``galette:feature:enable``, ``galette:feature:disable`` and ``galette:feature:status`` commands do the same from the command line.

.. _advanced_config_cache:

Cache
-----

.. versionadded:: 1.4.0

Galette keeps in its cache files it can build again whenever it needs them: compiled pages, the news feed, the list of available releases, and a few others. Clearing it is the first thing to try when a change does not show, after an update for example.

The **Cache** tab of the advanced configuration page sums the cache up in cards, each with its own button:

* **Galette cache**: what the running version keeps. **Clear cache** removes it. No data is lost, the next pages are only slower to display,
* **Previous versions**: caches left behind by updates, no longer used. **Delete previous versions** removes them,
* **OPcache used**: the memory PHP uses to keep its scripts compiled. **Reset OPcache** empties it.

.. image:: ../_styles/static/images/usermanual/advanced_config_cache.png
   :scale: 50%
   :align: center
   :alt: The cache tab of the advanced configuration

Files are removed by the web server itself, so none of them is left behind with the wrong owner, as happens when they are removed by hand from another account.

The **Previous versions** card only shows when the cache sits in its default directory, ``galette/data/cache``. The **OPcache used** card only shows when OPcache is enabled, and when its functions are not restricted to other scripts by ``opcache.restrict_api``.

.. warning::

   OPcache memory is shared by every application of the same PHP pool: resetting it applies to all of them, not only to Galette.

Some caches are not cleared along with the others, since clearing them is not free: the towns located for the :ref:`maps <maps>`, the date telemetry data were last sent, and the requests recorded by the debug bar. They can only be cleared one by one, with the :ref:`galette:cache:clear command <cli_cache_clear>`, which also lists what each cache holds.

.. _galettemodes:

Galette modes
=============

Several modes are provided in Galette you can configure with ``GALETTE_MODE`` constant (:ref:`see Galette behavior configuration <behavior>`). This directive can take the following values:

* ``PROD``: production mode (non production instance should be on another mode). This is the default mode for releases, but it may change in development branch.
* ``DEMO``: demonstration mode, the same as ``PROD`` but with some features disabled like sending emails, modifying superadmin data, ...
* ``TEST``: reserved for unit tests.
* ``MAINT``: maintenance mode. Only super admin will be able to login.

Under maintenance, every page shows a maintenance message, with a ``503`` HTTP status, except the login page. That page warns that only the super administrator can log in, and does not offer to recover a lost password. Any other account is refused, even with the right password. Users who were already logged in only get the maintenance message.

Once logged in, the super administrator uses Galette as usual; a banner at the top of the pages reminds them of the maintenance mode. The maintenance ends when the ``GALETTE_MODE`` line is removed.

.. versionchanged:: 1.3.6

   The super administrator can log in under maintenance. Before, the login page itself was replaced by the maintenance message, and nobody could log in.

.. _debug:

Galette Debug
=============

.. versionadded:: 1.1.0

A dedicated constant name ``GALETTE_DEBUG`` can be used to enable debug mode. With this mode on:

- some data will not be stored in session,
- default log level is set to ``DEBUG``, and SQL queries are logged,
- nothing is cached (news, reference data, ...),
- error pages show the details of the error,
- templates refuse undefined variables, instead of displaying nothing,
- database version check will not be done.

When development dependencies are installed, the super administrator can also turn on a debug bar from their user menu (**Enable debug bar**), which shows the requests, queries, logs and timings of each page.

.. _behavior:

**********************
Behavior configuration
**********************

Some of Galette behaviors are set by declaring constants in the ``galette/config/behavior.inc.php`` file. A commented example of every one of them ships as ``behavior.inc.php.dist``, next to it.

For example:

.. code-block:: php

   <?php
   define('GALETTE_DEBUG', true);

.. versionchanged:: 1.3.0

   Only the settings Galette needs **before it can reach database** are still declared here. The others became regular settings, editable from the :ref:`advanced configuration <advanced_config>` page.

The following settings can be set:

* ``GALETTE_DEBUG``: enable debug mode, :ref:`see Galette debug <debug>`,
* ``GALETTE_MODE``: instance mode, :ref:`see Galette modes <galettemodes>`,
* ``GALETTE_LOG_LVL``: verbosity of the logs, as an `Analog <https://github.com/jbroadway/analog>`_ level. Defaults to ``WARNING``, or ``DEBUG`` in debug mode,
* ``GALETTE_SQL_DEBUG``: dump every SQL query to ``data/logs/galette_sql.log``,
* ``GALETTE_FEATURE_FLAGS``: :ref:`experimental features <experimental_features>` to enable, as an array. Declaring it takes precedence over what is set from the advanced configuration or the command line.
* ``GALETTE_DEMO_ACCOUNTS``: in ``DEMO`` :ref:`mode <galettemodes>` only, accounts offered on the login page, each with its login, its password and an optional label; each one gets a button logging in with it.

Settings that moved
===================

.. versionadded:: 1.3.0

   Three settings that used to be declared here are now stored in database, and edited from the :ref:`advanced configuration <advanced_config>` page:

* ``GALETTE_URI`` became ``pref_galette_url``,
* ``GALETTE_X_FORWARDED_FOR_INDEX`` became ``pref_x_forwarded_for_index``, :ref:`see logging IP addresses behind a proxy <proxy_ip>`,
* ``GALETTE_TIMEOUT`` became ``pref_session_timeout``.

Declaring one of them still works, and **still takes precedence over the stored value**: nothing breaks on upgrade. Galette then writes a warning in its logs, and the advanced configuration page shows the setting as *locked*, naming the constant responsible. Remove it from ``behavior.inc.php`` to manage the setting from the page.

.. note::

   ``pref_galette_url`` is the one setting the :ref:`reminders cron script <reminders>` cannot do without: it runs with no incoming request, so it has no way of guessing the address of your instance. Set it - or keep the constant - if you automate reminders.
