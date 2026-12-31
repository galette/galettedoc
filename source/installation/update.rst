.. _update:

********
Updating
********

If you are using an old Galette release, it's time to update.

.. warning::

   An update is often not something light, your data may be modified. So, please make sure you made **a backup of your current database**, or you may lose all or a part of your data.

   A backup of all Galette files is also recommended: it will help if a bug prevents the update and you have to restore the previous version.

   If you need to go back to the previous version, see :ref:`restoring a backup <update_restore>`.

.. note::

   Since Galette 2.0, a database older than Galette 0.70 cannot be updated directly. Install the `latest Galette 1.3 release <https://galette.eu/download/>`_ first and update your database with it, then install the current version and update again.

Updating files
==============

First, logout from your instance, and make sure to use a maintenance mode to prevent other users to reach the instance.

Galette has its own :ref:`maintenance mode <galettemodes>`: only the super administrator can log in. To enable it, add the ``define('GALETTE_MODE', 'MAINT');`` line to the ``config/behavior.inc.php`` file (see :ref:`behavior configuration <behavior>`). Enable it before you back up the database, so no one changes the data after the backup.

Then, download latest Galette version and uncompress it in a new :ref:`installation directory <installationdir>`. For more information on files installation, refer to the :ref:`prepare installation <preparation>` section.

Put the new installation directory next to the current one - for example ``/var/www/galette-1.3.1`` beside ``/var/www/galette-1.3.0``. Do not copy new files over the old ones: files removed from Galette would stay on your server. Do not forget to set :ref:`file permissions <droitsfichiers>` on the new directory.

Some directories keep data and/or configurations and should be copied back to the new instance:

* ``config/config.inc.php``. If the file is present, the update reads everything from it - database password included - and never asks you for a credential again. If it is missing, Galette cannot know it is an update: it would offer a brand new installation instead,
* ``config/encryption.key``, since Galette 2.0: without it, :ref:`stored secrets <stored_secrets>` such as the SMTP password cannot be read anymore,
* ``data/photos`` your members photos and logos,
* ``data/exports`` contains CSV exports,
* ``data/imports`` contains the CSV files uploaded to be imported,
* ``data/files`` contains files from dynamic fields of type file,
* ``data/attachments`` contains mailing attached documents.
* ``data/documents`` contains the :ref:`documents <documents>` of the association,
* ``data/plugins`` remembers which plugins have been disabled,
* ``config/behavior.inc.php``, ``config/local_paths.inc.php``, ``config/local_acls.inc.php``, ``config/local_export_fields.inc.php`` and ``config/exports.yaml``, if you created any of them,
* ``lang/*_local_lang.php``, if you overrode some translations,
* ``config/local``, since Galette 2.0: :ref:`your own styles and scripts <local_files>`. In previous versions, they were in ``webroot/themes/default``: see :ref:`updating to Galette 2.0 <update_20>`,
* ``plugins`` your current plugins. It is a good idea to check if new plugins versions are available ;)

Finally, change your web server configuration so it points to the ``galette/webroot`` directory of the new installation directory (see :ref:`web server directory exposition <installationsubdir>`), and reload it. Keep the previous installation directory until the update is over: along with your database backup, it is your way back.

.. note::

   If the new files are reached through the same path as the old ones (a symbolic link, for example), PHP may keep running the previous version from its cache, and Galette asks for an update that is already done.

   Reload PHP (PHP-FPM, or your web server) once the new files are in place.

Once files are updated, go to your Galette instance. It will ask you if needed to proceed to the update of your database.

If so, you can run the update :ref:`from the command line <update_cli>`, or from your browser: :ref:`enable the installer <enableinstaller>` by creating the ``data/ENABLE_INSTALL`` file, then visit the install URL ``/installer.php`` (ex: https://your.domain.name/installer.php). Galette sees your configuration file and runs an update, you have nothing to choose.

Since Galette 1.3.6, you have to enter the code written in that file first, see :ref:`enabling the installer <enableinstaller>`.

If it asks you nothing you're just done already ;)


.. _update_20:

Updating to Galette 2.0
=======================

Some changes are made on update to Galette 2.0:

* **Roles**: the rights that were set from the preferences - members creation, and what groups managers can do on members, groups, mailings, exports, contributions and transactions - become :ref:`system roles <roles_upgrade>`, and are removed from the preferences,
* **Maps**: maps are now part of Galette, and take over the positions the maps plugin stored. That plugin cannot be enabled anymore: do not copy it to the new installation directory. See :ref:`maps <maps>`,
* **Two-factor authentication**: the *disabled* policy has been removed. Instances where it was selected switch to the *optional* one, see :ref:`two-factor authentication <pref_2fa>`,
* **Compulsory two-factor authentication**: it is always offered. The **Experimental features** tab of the advanced configuration, which allowed it, has been removed, along with the ``GALETTE_FEATURE_FLAGS`` constant. A compulsory policy that was selected without enabling this feature did not apply: it goes back to *optional*, and the update report tells so,
* **Uploaded files**: documents, mailing attachments and files of dynamic fields are restricted to a list of :ref:`allowed extensions <upload_extensions>`. Check it covers the files your association uses,
* **Currency**: amounts now have a currency, which an updated instance does not know. Choose it from the preferences; until then, amounts are displayed without any. See :ref:`currency <pref_currency>`,
* **Passwords**: strength is now how hard a password is to guess. A minimum length under 8 characters is raised to 8, the *none* and *very strong* levels become *strong*, and the blacklist is enabled; the *weak* and *medium* levels are kept. Existing passwords still work, but members whose password does not follow the rules are warned when they log in. Once updated, you can change those settings, see :ref:`password rules <password_rules>`,
* **Your own styles and scripts**: they are now in the ``config/local`` directory, see :ref:`local files <local_files>`. If you had created some of these files in ``webroot/themes/default``, copy them from your previous installation directory. The installer does not remind you of it: without them, your changes are just not applied.

  * ``galette_local.css`` becomes ``config/local/galette_local.classic.css``,
  * ``galette_print_local.css`` becomes ``config/local/galette_print_local.classic.css``,
  * ``tracking.js`` becomes ``config/local/tracking.js``.

  Styles are renamed because they were written for the look of previous versions, now the *Classic* theme, which your instance keeps. If they use images or fonts, copy these files to ``config/local`` as well, and check their addresses.

* **Parents of members**: a member can now have :ref:`several parents <linkmembers>`. Members stay attached to the parent they had, who can still change their card. In the database, the ``parent_id`` column of the members table is replaced by the ``galette_members_parents`` table (``id_adh`` for the member, ``id_parent`` for the parent). If you wrote :ref:`parameted exports <csv_exports>`, or if other tools read the database, change the queries that use ``parent_id``. CSV import models and local export fields that name ``parent_id`` still work,
* **PDF**: PDF files are generated with another library. PDF models from previous versions are kept as they are on update: check your :ref:`PDF models <pdf_models>` render as expected.

.. _update_20_secrets:

The SMTP password, the second factors and the signing secrets of webhooks are also encrypted during the update, with a key created in the ``config/encryption.key`` file. From then on, **back up that file along with your database**, see :ref:`stored secrets <stored_secrets>`.

The update does not start if the key cannot be created: make the ``config`` directory writable, then try again.

Updating database
=================

.. warning::

   A new Galette release does not always need a database update: sometimes, updating the files is enough, even for a major release.

   Galette will tell you if an update is needed, no need to "force" an update.

.. versionchanged:: 2.0.0

   Galette and its plugins are updated together, from a single page and in one click, or :ref:`from the command line <update_cli>`. Former steps, such as the selection of the previous version, have been removed.

Everything the update needs, database password included, is read from your configuration file. Database information is only asked if that file cannot be read or is incomplete: fill it in with the very same information as before, the table prefix included.

Before the update
-----------------

Once you have entered the code of the installer, a page tells what is going to be updated. Nothing is changed until you click on **Update**:

.. image:: ../_styles/static/images/installation/update_1_before.png
   :scale: 50%
   :align: center
   :alt: What is going to be updated, and the reminder to back up

* the installed version, and the new one,
* **Plugins to update**: their database will be updated right after the one of Galette,
* **Incompatible plugins**: they are made for another version of Galette, and stay disabled until you install a version that works with this one. Their data are kept,
* **Plugins that are now part of Galette**: remove their directories once the update is done.

Requirements, access to the database and permissions are checked as well, but only displayed when something is wrong. Fix it, then click on **Retry**.

Make sure your backup is done, then click on **Update**.

If the database of Galette is already up to date, the page tells so and nothing is run again: it only offers to update the plugins that need it, if any.

During the update
-----------------

A window covers the page while Galette, then its plugins, are updated. It may take a few minutes: do not close the page, the result is displayed at the end.

.. image:: ../_styles/static/images/installation/update_2_progress.png
   :scale: 50%
   :align: center
   :alt: Update in progress

If the update is interrupted anyway, open the installer again: it goes on from where it stopped.

Result
------

.. image:: ../_styles/static/images/installation/update_3_result.png
   :scale: 50%
   :align: center
   :alt: Result of a successful update

What is left for you to do or check, such as choosing the currency, is listed under **To be checked**. The details of what has been done for Galette and for each plugin are folded at the bottom of the page.

If your instance has never sent :ref:`telemetry <telemetry>` data, the page tells that they will now be sent every week. **What will be sent?** describes them, and displays the raw data; click on **Do not send** there to disable telemetry.

.. note::

   The ``data/ENABLE_INSTALL`` file is removed once the update has completed. If Galette cannot remove it, the page tells so: remove it by hand.

.. _update_cli:

From the command line
---------------------

.. versionadded:: 2.0.0

The ``update`` :doc:`command </command-line>` does the same as the page: it updates Galette, then its plugins. The installer does not have to be enabled.

Once the files are in place and your backup is done, run it from the new installation directory, as the user of your web server: files created during the update, such as the encryption key, must be readable from there.

::

    $ cd /var/www/galette-2.0.0
    $ sudo -u apache php bin/console update

It shows what is going to be updated, and asks for a confirmation. Two options are available:

* ``--dry-run`` only shows what would be done, without changing anything,
* ``--no-interaction`` does not ask for a confirmation, for scripts.

::

    $ sudo -u apache php bin/console update --dry-run
     ---------------------- ---------------------
      Galette                1.3.7 -> 2.0.0
      Galette Auto           database 1.1 -> 1.2
      Galette Events         database 1.1 -> 1.3
      Galette Objects Lend   database 1.1 -> 1.7
     ---------------------- ---------------------

     [WARNING] Plugins that are not compatible with this version, they will not be
               loaded:

               Galette Paypal

     ! [NOTE] Plugins that are now part of Galette, they can be removed:
     !
     !        Galette Maps

    Operations
    ----------

     * Texts and contents
     * Roles and permissions
     * Members
     * API and webhooks
     * Security
     * Preferences
     * Foreign keys
     * Parents of members

     ! [NOTE] Nothing has been changed.

The exit code is not zero if the update of Galette, or of a plugin, has failed. Run the command again once the cause is fixed: it starts from what has failed.

If the update fails
-------------------

.. versionchanged:: 2.0.0

   The update stops at the first error, and can be started again.

If the update of Galette itself fails, plugins are not updated. The page tells which operation failed, and why. Fix the cause, then click on **Retry**. You can also close the page and open the installer again later: the update resumes where it stopped. Until it is complete, Galette keeps asking for it.

If it still fails, :ref:`restore your backup <update_restore>` to get your previous version back.

A plugin that fails does not prevent Galette and the other plugins from being updated:

.. image:: ../_styles/static/images/installation/update_4_failed_plugin.png
   :scale: 50%
   :align: center
   :alt: Galette has been updated, but not one of its plugins

**Retry** only runs again the plugins that failed. You can also use Galette, and update them later from the :ref:`plugins management interface <plugins_managment>`.

If the page tells that a plugin prevents Galette from starting, install a version of this plugin that works, or remove its directory, then click on **Retry**. Its data are kept.

If the installer refuses to update
----------------------------------

.. versionadded:: 2.0.0

Before changing anything, the installer and the ``update`` command check where the database comes from. They refuse to go further in four cases:

* **No version of Galette has been found in the database**: either it is older than Galette 0.70, and has to be updated with the latest Galette 1.3 release first; or the installer does not look at the right place: check the name of the database and the tables prefix in the ``config/config.inc.php`` file,
* **The version of the database cannot be read**: the logs of Galette, in the ``data/logs`` directory, tell why,
* **The database comes from a newer version of Galette**: the files you have installed are older than the database. Install the files of the newer version, or restore a backup that matches your files,
* **A backup has been restored over a more recent database**: tables of the newer version are still there, mixed with those of the backup. Restore the backup again, following all the steps below.

.. _update_restore:

Restoring a backup
==================

An update cannot be undone: restoring the backup you made before it is the only way to go back. Everything entered in Galette since that backup is lost.

A backup only replaces the tables it contains: those added by a newer version would remain. This is why the current tables must be removed first:

#. Make sure your backup is complete and readable, since the next step erases the current data.
#. Remove **all** the tables whose name starts with the prefix of Galette: ``galette_``, unless you chose another one. It is the ``PREFIX_DB`` value of the ``config/config.inc.php`` file. If the database is only used by Galette, you can remove it and create an empty one instead.
#. Restore the backup, with the tool you made it with.
#. To go back to the previous version, point your web server to the previous installation directory again. To update again, open the installer as explained above.

.. _update_after:

After the update
================

The databases of your plugins have been updated along with Galette. The :ref:`plugins management interface <plugins_managment>` tells what remains to be done:

* a plugin marked as *Need update* has not been updated: click on its **Update** button,
* a plugin marked as *Incompatible with current version* is made for another Galette release: download a more recent version of it, then update it from the same page,
* a plugin marked as *Part of Galette now, can be removed* is of no use anymore: remove its directory.

If you enabled the maintenance mode, remove the ``GALETTE_MODE`` line from the ``config/behavior.inc.php`` file of the new installation directory: it has been copied along with the configuration.

Once everything works, you can remove the previous installation directory.
