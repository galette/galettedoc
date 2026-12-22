.. _advanced_config:

**********************
Advanced configuration
**********************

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
=====================

Some features are complete, but new enough to stay off until you decide to try them. The **Experimental features** tab lists them, with what each one requires: **Enable** turns one on for the whole instance, **Disable** turns it off again. The tab is only displayed when Galette offers such features; the only one for now is ``two-factor-required``, which offers the :ref:`compulsory two-factor authentication policies <pref_2fa>`.

.. image:: ../_styles/static/images/usermanual/advanced_config_features.png
   :scale: 50%
   :align: center
   :alt: The experimental features tab of the advanced configuration

A feature declared in the ``GALETTE_FEATURE_FLAGS`` constant (see :ref:`behavior configuration <behavior>`) is shown as *locked*, and can only be changed there. The ``feature:enable``, ``feature:disable`` and ``feature:status`` commands do the same from the command line.

.. _advanced_config_cache:

Cache
=====

.. versionadded:: 2.0.0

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

Some caches are not cleared along with the others, since clearing them is not free: the towns located for the :ref:`maps <maps>`, the date telemetry data were last sent, and the requests recorded by the debug bar. They can only be cleared one by one, with the :ref:`cache:clear command <cli_cache_clear>`, which also lists what each cache holds.

.. _advanced_config_emergency:

Emergency
=========

.. versionadded:: 2.0.0

When an account or an access is compromised - a stolen password or a leaked API token, for example - the **Emergency** tab cuts what is open, without waiting for sessions or tokens to expire. Change the compromised passwords first: otherwise, whoever holds them signs in again.

.. image:: ../_styles/static/images/usermanual/advanced_config_emergency.png
   :scale: 50%
   :align: center
   :alt: The emergency tab of the advanced configuration

Two actions are offered. Neither can be undone, and your password is asked again for each of them:

* **Sign everybody out**: every session is closed at its next request; everybody but you has to sign in again,
* **Revoke all API accesses**: every :ref:`personal token <api_tokens>` and every access given to :ref:`applications <api_applications>` is revoked; the tab tells how many are open. Applications stay declared, but members have to give them access again.

Both actions are recorded in the :ref:`history <history>`. The ``sessions:close`` and ``api:token:revoke --all`` commands do the same from the :doc:`command line </command-line>`.

The tab also tells whether :ref:`webhooks <webhooks>` and the :ref:`REST API <api>` are enabled, and links to the **Security parameters** of the preferences, where they are turned off and on again.

.. _upload_extensions:

Change allowed file extensions
==============================

.. versionadded:: 2.0.0

Documents, files attached to an :ref:`e-mailing <emailing>` and files stored in a :ref:`dynamic field <dynamic_fields>` are only accepted when their extension is in the list set by ``pref_upload_extensions``, reachable from the :ref:`advanced configuration <advanced_config>` page.

Extensions are separated by spaces, without their dot. The default list holds office documents, pictures, text and zip archives:

.. code-block:: text

   pdf odt ods odp odg doc docx xls xlsx ppt pptx rtf txt csv jpg jpeg png gif webp zip

Add the extensions your association needs, or remove those it does not want to receive. An empty list lets any extension in.

Member pictures, logos and CSV imports are not concerned: they keep the fixed list of formats they can work with.

.. warning::

   Files a web server could run, such as ``.php`` ones, are always refused, whatever the list says. Adding such an extension to the list is refused as well.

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
