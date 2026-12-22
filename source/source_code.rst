*******************
Galette source code
*******************

Galette sources are stored in `Git repositories <https://en.wikipedia.org/wiki/Git>`_ on `Galette GitHub organization <https://github.com/galette/>`_.

All repositories follow the same development model, therefore you will find two branches in each:

* ``master``: this is always the latest stable release,
* ``develop``: the development version, which may be unstable.

Galette core and its documentation also have a maintenance branch, named after the stable version (``1.3.x`` for example), where fixes for the next bugfix release are gathered.


.. table::
   :width: 100%

   =================== =============================================
   Project             Repository
   =================== =============================================
   Galette core        https://github.com/galette/galette
   Galette docker      https://github.com/galette/docker
   Documentation       https://github.com/galette/galettedoc
   Official plugins    https://github.com/galette-plugins
   =================== =============================================

To fix a bug or add a feature, read `Contributing code <https://apidoc.galette.eu/en/develop/development.html>`_: branches, pull requests, organization of the code, tests. To write a plugin, see `Plugin development <https://apidoc.galette.eu/en/develop/plugins.html>`_.

.. _deps:

Third-party libraries
---------------------

Galette's third-party dependencies are not included in the repository.
Instead, PHP dependencies are handled with `Composer dependency manager <https://getcomposer.org>`_ and JavaScript ones with `Node Package Manager (npm) <https://npmjs.com>`_ and `gulp <https://gulpjs.com/>`_.

In order to install all third party dependencies, just go to the Galette source directory and run:

::

   $ cd galette.git
   $ ./bin/install_deps

This script requires `Composer <https://getcomposer.org>`_ and `npm <https://npmjs.com>`_ (shipped with `Node.js <https://nodejs.org>`_) to be installed.

Generated files
---------------

Some files are not versioned either, they are built when dependencies are installed:

* compiled translations, which require ``msgfmt`` (from GNU gettext tools),
* the list of the default emails texts of former releases, which is built from Git tags. When upgrading from Galette 1.3 or older, it is used to tell the emails texts you have customized from the ones you have not.

Once you have updated your copy of the sources, build these files again:

::

   $ ./bin/console dev:compile-locales
   $ ./bin/mail-texts-sums

If your copy has no Git tags (a shallow clone, for example), retrieve them first with ``git fetch --tags``. Without this list, an upgrade does not lose any text: they are all kept as customized ones, and the upgrade report warns you.
