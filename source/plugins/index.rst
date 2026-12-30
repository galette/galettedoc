.. meta::
   :description: Extend Galette with plugins: how to install and manage them, official plugins documentation and third party plugins.

.. _plugins:

.. only:: builder_html or readthedocs

   .. rst-class:: docs plugins_doc

   :doc:`Plugins documentation <index>`

.. rst-class:: doc_main_page

=======
Plugins
=======

Plugins system allows to extend Galette with specific features that would not be useful for most of the users. Incompatible plugins will automatically be disabled, in which case you should consider upgrading to a more recent version.

Each plugin is a simple directory in ``{galette}/plugins/``, then refer to the plugin documentation to install it.

****************
Existing plugins
****************

The `galette-plugins organization <https://github.com/galette-plugins/>`_ hosts all plugins. See :doc:`how to add your plugin <plugins-tiers>` if you want yours to join.

* `Auto <https://galette-plugins.github.io/plugin-auto/>`_
* `Events <https://galette-plugins.github.io/plugin-events/>`_
* `ObjectsLend <https://galette-plugins.github.io/plugin-objectslend/>`_
* `Activities <https://galette-plugins.github.io/plugin-activities/>`_
* `oAuth2 <https://galette-plugins.github.io/plugin-oauth2/>`_
* `Stripe <https://galette-plugins.github.io/plugin-stripe/>`_
* `HelloAsso <https://galette-plugins.github.io/plugin-helloasso/>`_
* `LegalNotices <https://galette-plugins.github.io/plugin-legalnotices/>`_

To write your own plugin, see the `plugins development documentation <https://apidoc.galette.eu/en/develop/plugins.html>`_.

.. toctree::
   :hidden:

   plugins-tiers.rst

.. _plugins_managment:

****************************
Plugins management interface
****************************

A plugins management interface is provided, you will find it from the dashboard or in the configuration menu. After you have downloaded plugin(s) in Galette ``plugins`` directory, a list will be displayed:

.. image:: ../_styles/static/images/usermanual/plugins_managment.png
   :scale: 50%
   :align: center
   :alt: Plugins management

If web server has write access to the ``data/plugins`` directory, then you can enable or disable any plugin from its actions menu (**⋮**).

If plugin requires a database to work, you can play installation and update scripts from the interface.

Unlike Galette, no information will be asked to you, since all is already available from your current instance.

.. versionchanged:: 2.0.0

   Installing or updating a plugin database only asks for a confirmation.

Click on **Install** or **Update**, on the row of the plugin. Galette tells whether the database will be installed, or updated and from which version, and only asks you to confirm:

.. image:: ../_styles/static/images/usermanual/plugin_initdb.png
   :scale: 50%
   :align: center
   :alt: Confirming the installation of a plugin database

Database permissions are checked, and only displayed when they are not sufficient: fix them, then click on **Retry**. A plugin whose database is up to date cannot be installed again over its data.

When you :ref:`update Galette <update>`, the databases of its plugins are updated along. You only have to do it from this page when you install a new version of a plugin afterwards, or when its update failed.

When several plugins have a database to update, a message above the list offers to update all of them at once with **Update all**.

Enabling a disabled plugin whose database is missing or outdated opens its installation or update right away.

.. versionchanged:: 1.3.0

   Each plugin now has its own database version, and is updated on its own. The page lists the active plugins first, then the inactive ones, with the reason why they are inactive.

An icon next to the name of an inactive plugin tells why it is not active:

* **Not installed**: the plugin needs database tables that have not been created yet. Click on **Install** to create them,
* **Need update**: the plugin files are more recent than its database. Click on **Update** to run the update,
* **Explicitly disabled**: the plugin has been disabled from this page, or from the :doc:`command line </command-line>`. Choose **Enable** in its actions menu (**⋮**) to enable it again,
* **Incompatible with current version**: the plugin is made for another version of Galette; look for a more recent version of the plugin,
* **A required file is missing**: the plugin files are incomplete; download the plugin again,
* **Database version missing**: Galette cannot tell which version of the plugin database is installed,
* **Invalid plugin definition**: the ``_define.php`` file of the plugin is not valid; look for a more recent version of the plugin,
* **Part of Galette now, can be removed**: the feature is now provided by Galette itself, as :ref:`maps <maps>` are; remove the plugin directory.

A plugin whose database is more recent than the plugin itself, after going back to a previous version of the plugin, is reported as incompatible: install the version of the plugin that matches its database again.

Settings of active plugins are found in the **Configuration** menu, under **Plugin settings**; see the :ref:`main menu <main_menu>`.

The name of an active plugin opens a window with information about it: version, author, routes and access rights.

.. warning::

   Back up your database before installing or updating a plugin database, as you would before updating Galette itself.
