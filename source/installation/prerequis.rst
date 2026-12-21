.. include:: /globals.rst
   :start-after: :orphan:

.. _prerequis:

*************************
Prerequisites and hosting
*************************

To install Galette, you will need to meet the following requirements :

* a web server (like Apache),

  Apache and `Nginx <https://nginx.org>`_ both have :ref:`configuration examples <installationsubdir>`. Apache needs its ``mod_rewrite`` module.

* PHP 8.3 or more recent,

  * `ctype`, `curl`, `dom`, `fileinfo`, `filter`, `gd`, `gettext`, `iconv`, `intl`, `mbstring`, `session` and `SimpleXML`,
  * `PDO`, with `pdo_mysql` or `pdo_pgsql` depending on your database,
  * `openssl` is recommended, but not required.

    Applications that connect to the :ref:`API <api>` with OAuth 2 need it.

    Without it, neither these applications nor :ref:`signing in on other sites <openid_connect>` exist in Galette: their pages, settings and commands are not there. Everything else works, personal API tokens included.

* A database server, `MariaDB <https://mariadb.org>`_ 10.5 minimum (or MySQL 8.0 minimum), or `PostgreSQL <https://postgresql.org>`_ 15 minimum.

A recent web browser with Javascript enabled is also required to use Galette.

Galette is tested continuously with recent versions of these components. If you encounter issues with a recent version, please let us know ;)

The installer checks the PHP version, the extensions and the database version, and tells you what is missing.

.. _prerequis_php:

PHP settings
============

Galette works with the default settings of most PHP installations. A few of them are still worth a check:

* **Upload limits**: ``upload_max_filesize`` and ``post_max_size`` limit the size of the files sent to Galette (pictures, documents, attachments, imports), whatever its own :ref:`maximum upload sizes <upload_sizes>` say,
* **Sending e-mails**: the *PHP mail() function* method needs PHP to be able to send messages; on Linux, ``sendmail_path`` must not be empty. If your host does not allow it, use a SMTP server, see :ref:`e-mail settings <pref_email>`,
* **News**: the news shown on the dashboard are only loaded when ``allow_url_fopen`` is enabled,
* **OPcache** (optional): Galette is faster with it. PHP must be reloaded after an :ref:`update <update>`,
* **sodium** (optional): :ref:`stored secrets <stored_secrets>` are encrypted with a slower implementation written in PHP if not present.

.. _prerequis_hosting:

Choosing a hosting
==================

Galette runs on a dedicated or virtual server as well as on many shared hostings. Before choosing one, check that it provides:

* **the versions above**: PHP, its extensions, and the database server,
* **a dedicated directory**: a domain or a subdomain you can point to the ``galette/webroot`` directory. Galette can run from a subdirectory instead, but it is less secure, see :ref:`installation directory <installationdir>`,
* **HTTPS**: without it, passwords and members data are sent in clear text over the internet,
* **scheduled tasks** (``cron``), for :ref:`automatic reminders and background sending <cron_tasks>`; Galette works without them,
* **a shell access** (SSH), optional: it gives you the :doc:`command line <../command-line>`.

Some hosting companies need a specific setup, see :ref:`specific cases <installation_specific_cases>`.
