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

   Updating from a 0.6x release is deprecated since Galette 1.3. It is not tested anymore (those releases are more than 15 years old!), and your attempt may fail.

   If this is your case, you should first `migrate to Galette 0.7.8 <https://galette.eu/download/archives/galette-0.7.8.tar.bz2>`_; and do another migration to the latest version.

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

If so, :ref:`enable the installer <enableinstaller>` by creating the ``data/ENABLE_INSTALL`` file, then visit the install URL ``/installer.php`` (ex: https://your.domain.name/installer.php). Galette sees your configuration file and runs an update, you have nothing to choose.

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

* **PDF**: PDF files are generated with another library. PDF models from previous versions are kept as they are on update: check your :ref:`PDF models <pdf_models>` render as expected.

.. _update_20_secrets:

The SMTP password, the second factors and the signing secrets of webhooks are also encrypted during the update, with a key created in the ``config/encryption.key`` file. From then on, **back up that file along with your database**, see :ref:`stored secrets <stored_secrets>`.

If the update report tells that the key could not be created, make the ``config`` directory writable, then :ref:`encrypt the secrets from the command line <cli_secrets>`.

Updating database
=================

.. warning::

   A new Galette release does not always need a database update: sometimes, updating the files is enough, even for a major release.

   Galette will tell you if an update is needed, no need to "force" an update.

Update process is very similar to :doc:`Galette installation process <galette>`, with some steps that change. All is mostly transparent, information are provided on each step.

Database information
---------------------

.. versionchanged:: 1.3.0

   Database information are not asked anymore, and neither is the installation type.

The update reads the database type, host, port, name, user, password and table prefix from your configuration file, and goes straight to the access and permissions check. The form only comes back if that file cannot be read or is incomplete - fill it in with the very same information as before, the table prefix included.

Previous version selection
--------------------------

.. versionchanged:: 1.3.0

   When the version can be read from the database, this step is skipped.

Galette reads the version its database holds and updates from there. The step below is only displayed when that reading is not conclusive - which is the case for a pre 0.7 database, since the table holding the version did not exist yet. Select the version you are coming from, the one Galette guessed is displayed as bold text:

.. image:: ../_styles/static/images/installation/5_update_version_select.png
   :scale: 50%
   :align: center

The step is also displayed when your database is already up to date, so you get a chance to stop before running the scripts again:

.. image:: ../_styles/static/images/installation/5bis_already_updated.png
   :scale: 50%
   :align: center

Once update scripts have run, a summary will be displayed.

.. versionadded:: 2.0.0

   What is left for you to do or check, such as choosing the currency, is listed above the summary, under **To be checked**.

.. note::

   The ``data/ENABLE_INSTALL`` file is removed once the update has completed.

If the update fails
-------------------

.. versionchanged:: 2.0.0

   The update stops at the first error, and can be started again.

The summary tells which operation failed, and why. Fix the cause, then click on **Retry**. You can also close the page and open the installer again later: the update resumes where it stopped. Until it is complete, Galette keeps asking for it.

If it still fails, :ref:`restore your backup <update_restore>` to get your previous version back.

If the installer refuses to update
----------------------------------

.. versionadded:: 2.0.0

Before changing anything, the installer checks where the database comes from. It refuses to go further in two cases:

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

Each plugin has its own database version. Once Galette is updated, open the :ref:`plugins management interface <plugins_managment>`:

* a plugin marked as *Need update* runs its update scripts with its **Update** button. The ``plugins:install-db`` :ref:`command <cli_plugins>` does the same from the command line,
* a plugin marked as *Incompatible with current version* is made for another Galette release: download a more recent version of it.

If you enabled the maintenance mode, remove the ``GALETTE_MODE`` line from the ``config/behavior.inc.php`` file of the new installation directory: it has been copied along with the configuration.

Once everything works, you can remove the previous installation directory.
