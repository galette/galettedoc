************
Installation
************

.. include:: /globals.rst
   :start-after: :orphan:

Galette installation is a web based process (once :doc:`preparation steps <preparation>` are done). Go to the ``/installer.php`` URL of your instance (ex: https://your.domain.name/installer.php), once the :ref:`installer is enabled <enableinstaller>`. :doc:`Update process <update>` is documented separately.

You should rely on latest stable release, but it is also possible (if your know what you are doing, this is more complex for non developers!) grab it from :doc:`source code <../source_code>`

.. _enableinstaller:

Enabling the installer
======================

.. versionadded:: 1.3.0

For security reasons, the installer does nothing until you tell it to. It stays closed as long as a file named ``ENABLE_INSTALL`` is missing from Galette |folder| ``data`` directory:

.. image:: ../_styles/static/images/installation/2_installer_disabled.png
   :scale: 50%
   :align: center

Create that empty file on the server, then reload the page:

::

   $ touch /path/to/galette/data/ENABLE_INSTALL

Creating it proves you have an access to the server, which a visitor passing by has not.

.. versionadded:: 1.3.6

   The installer asks for a code before its first step.

When the page is reloaded, Galette writes a random code in the file. Read it on the server, and enter it on the page:

::

   $ cat /path/to/galette/data/ENABLE_INSTALL

.. image:: ../_styles/static/images/installation/2bis_installation_code.png
   :scale: 50%
   :align: center

If the file remains empty, or if you cannot read it, replace it with a file of the same name that holds a code of your own, at least 8 characters long and hard to guess.

As long as the file is there, administrators see a message on every page of Galette.

Galette removes the file by itself once the installation - or the :doc:`update <update>` - has completed, so the installer closes again behind you. That requires a write access on the |folder| ``data`` directory itself, which is not among the :ref:`directories Galette needs to write into <droitsfichiers>`. If it is read only for the web server, the last step displays a warning instead: remove the file by hand, the installation is complete all the same.

.. note::

   It is the **absence** of the file that closes the installer, and that is on purpose: losing it can only close the installer, it can never open it.

Installation or update?
=======================

.. versionchanged:: 1.3.0

   Galette does not ask anymore, and the corresponding step has been removed.

The mode is deduced from the |phpfile| ``config/config.inc.php`` file: no configuration file means a new installation, an existing one means an :doc:`update <update>`.

.. warning::

   To install a brand new instance over an existing one - erasing its data - remove the configuration file first. As long as it is there, Galette will only offer to update.

Requirements check
==================

.. note::

   You can also open the ``/compat_test.php`` URL of your instance (ex: https://your.domain.name/compat_test.php) in your browser, or use the ``bin/console checks`` command.

Please check the following if you want Galette to install without problems:

* your PHP version is high enough,
* PHP timezone is set,
* all required PHP extensions are installed and loaded,
* some directories require write access.

If one of the mandatory extensions is missing or if the timezone is not set, please ask you system administrator. Galette does not require any "exotic" extension.

The very first installation step will check those points, and will warn you if something gets wrong.

.. image:: ../_styles/static/images/installation/1_checks.png
   :scale: 50%
   :align: center

If all :ref:`the installation steps <preparation>` have been properly followed, directories ACLs should be correct, please refer to :ref:`files ACLs section <droitsfichiers>` and refresh page in your browser.

Database
========

First of all, make sure the database exists, and prepare all required information:

* host name
* database user name
* database user password
* database name
* database type (MariaDB/MySQL or PostgreSQL)

Database parameters
-------------------

On that screen, select your database type, and enter hostname, database name, user name and password. Tables prefix is useful if you do not have a Galette dedicated database, default proposal should be ok but you can choose what you want :)

.. image:: ../_styles/static/images/installation/3_bdd.png
   :scale: 50%
   :align: center

.. note::

   This step is displayed for a new installation only. When updating, everything - password included - is read from the existing configuration file, and the step is skipped. It only comes back if that file cannot be read, or if it is incomplete.

Database checks
---------------

Next screen will try to connect to the database using provided elements, then it will check database rights are correct (user can add/remove/alter tables, and can add/remove/edit rows, ...).

.. image:: ../_styles/static/images/installation/4_bdd_rights.png
   :scale: 50%
   :align: center

If there is a connection error, go back to previous step, fix your setup and try again. If you see rights issues, get them fixed on your server, then reload the page in your browser.

Create tables
-------------

.. note:: Those instructions are only for installation. When updating, a database already exists.

If a connection can be established to the database, and all is correct; installer will now create the tables, and insert default values. You can show created tables from any graphical tool or in command line:

* MariaDB:

  ::

     mysql> use mygalette;
     mysql> show tables;

* PostgreSQL:

  ::

     postgres=# \c mygalette
     postgres=# \dt

.. image:: ../_styles/static/images/installation/5_tables_creation.png
   :scale: 50%
   :align: center

Admin parameters
================

.. note:: This screen is displayed from installation only. When updating, super admin user is already existing.

Next screen will ask you for information to create the Galette super admin user. Using Galette, you can set some members as administrators, but the one created at installation time is not a member, cannot be removed, and has some extra rights.

.. versionchanged:: 2.0.0

   The password must follow the default :ref:`password rules <password_rules>`: at least 8 characters, hard to guess, and not a common one.

A :ref:`gauge <password_gauge>` under the field tells whether the password is accepted, and what to do otherwise. A few uncommon words make a strong password that is easy to remember; do not use the username in it.

.. image:: ../_styles/static/images/installation/6_admin.png
   :scale: 50%
   :align: center

Initialize
==========

.. versionchanged:: 2.0.0

   Initialization starts along with the previous step: it is no longer a step to confirm, and neither is telemetry.

Click on **Install** below the admin parameters: Galette writes the configuration file, then initializes some values in your fresh database, for example:

* default preferences,
* default contributions and status types,
* fields configuration and permissions,
* roles and their permissions,
* members default titles,
* default PDF models,
* ...

It may take a few minutes. Do not close the page, the result will be displayed.

.. image:: ../_styles/static/images/installation/7_progress.png
   :scale: 50%
   :align: center

If something fails, the page tells what went wrong. Fix it, then click on **Retry**: only the initialization is run again, the tables are already there.

Installation end
================

Installation is now finished, congratulations! Galette has removed the ``ENABLE_INSTALL`` file; if it could not, a warning asks you to :ref:`remove it by hand <enableinstaller>`.

.. image:: ../_styles/static/images/installation/8_result.png
   :scale: 50%
   :align: center

Two panels are about helping the project:

* anonymous :ref:`telemetry <telemetry>` data are sent every week, from the first page displayed once Galette is installed. **What will be sent?** shows them; click on **Do not send** there to disable telemetry,
* **Register** opens the page of the Galette website where you can register your organization as a Galette user.

You can now login to Galette, using super admin information you used at installation time. You can now go to the :doc:`Galette user manual <../usermanual/index>`.

.. image:: ../_styles/static/images/installation/10_login.png
   :scale: 50%
   :align: center

Happy Galette!
