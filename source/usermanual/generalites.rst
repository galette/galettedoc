.. _man_generalites:

************
Generalities
************

Rights
======

.. versionchanged:: 2.0.0

What each level is allowed to do is set with :ref:`roles <roles>`; therefore your instance may differ from the default configuration described here.

We can see several rights levels in Galette, allowing access to different parts and features of the application. Levels are:

* **super administrator** is a special user (the only one that is not a member) created at installation,
* **administrators** are members for whom the "administrator" checkbox has been checked,
* **staff members** have a specific status (President, Treasurer, Secretary, ...),
* **groups managers** have only rights on the groups they manage,
* **up to date members** are members whose account is active, and whose subscription is up to date,
* **members** are members whose membership is not up to date,
* simple **visitors**.

Staff members, administrators as well as the super administrator can create, edit and remove members, contributions, transactions, send emailings, ...

Administrators have also access to the application configuration, except the advanced configuration and the administration tools, which are kept for the super administrator.

Staff members can also reach the **Configuration** menu, to manage references lists (statuses, titles, contributions and payment types) and emails contents and PDF models.

The super administrator has a full access to the application, but not to all features. Indeed, this is not a member account, and it cannot have some of required information. It can change its own login and password from **My account**, then **My information**.

Members can change their own information, and can see their contributions and transactions (as read only).

Other roles can be created, and each role can be granted for the whole instance or for some groups only; see :ref:`roles <roles>`.

Visitors can - if this is set in the preferences - access public pages (trombinoscope, public members list, documents, maps), and can also register :)

.. _management_rules:

Management rules
================

Due dates are calculated by day. If a member pays before the end of his membership, duration of this membership will be added to remaining days. Example:

 | Roger subscribed on 2004-01-01 for one year,
 | if he pays for a year on 2004-12-13,
 | his due date will become 2006-01-01.
 | No day will be forgotten.

On the contrary, if a member renews his membership late, we evaluate again his membership duration:

 | Roger subscribed on 2004-01-01 for one year,
 | if he pays for a year on 2006-01-13,
 | his due date will become 2006-01-13.

He is not an up to date member from 2006-01-01 to 2006-01-13... On paper at least :)

Those rules are flexible because you can freely change membership dates on contributions, if you have rights to add or update them. We can imagine an association who stores all contributions on the first day of the next month (offering its members a longer membership time).

.. _man_2fa:

Two-factor authentication
=========================

.. versionadded:: 1.3.0

.. versionchanged:: 2.0.0

   Every member is invited to set up a second factor, not only administrators and staff members.

Every account can protect itself with a second factor: after the password, Galette asks for a six digits code that changes every thirty seconds. The :ref:`preferences <pref_2fa>` describe the policies an association can choose.

If you have not set one up, Galette invites you to when you log in. Nothing forces you to; **Later** keeps quiet for six months, **No** for a year.

You need an application to compute those codes. Any of them will do, they all follow the same standard; among the free ones:

* `Aegis <https://getaegis.app>`_ or `FreeOTP <https://freeotp.github.io>`_ on Android,
* `KeePassXC <https://keepassxc.org>`_ on a computer, in the *TOTP* field of an entry,
* Google Authenticator, Microsoft Authenticator, ... on Android and iOS.

Enabling it
^^^^^^^^^^^

Go to **My account**, then **Two-factor authentication**, and click on *Enable two-factor authentication*. Galette shows a QR code to scan with your application; if you cannot scan it, the key displayed next to it can be typed in by hand instead.

.. image:: ../_styles/static/images/usermanual/two_factor_enrol.png
   :scale: 50%
   :align: center
   :alt: QR code and key to scan or type in the authentication application

Your application then starts displaying codes. Type the current one in to confirm, and it is on. That first code is asked for on purpose: it makes sure your application really is set up before Galette starts requiring it.

Galette then displays **ten recovery codes**, and displays them only once.

.. image:: ../_styles/static/images/usermanual/two_factor_codes.png
   :scale: 50%
   :align: center
   :alt: The ten recovery codes, displayed only once

.. warning::

   Print those recovery codes, or save them somewhere that is not the device computing your codes. They are the way back in if you lose your phone. Each one works once, and Galette never shows them again -- it does not keep them in a readable form.

You can get ten new ones at any time from the same page, by giving a current code; the previous ones are then void.

Logging in
^^^^^^^^^^

Nothing changes for the password. Once it has been accepted, Galette asks for a code. Nothing else is reachable until it is given: an account waiting for its code is not logged in.

If you no longer have your device, use one of your recovery codes instead of a code: the same field takes both.

Disabling it
^^^^^^^^^^^^

From **My account**, then **Two-factor authentication**, a current code is required to turn it off. That is deliberate: somebody who found your session open should not be able to remove your second factor with a click.

If a policy makes it mandatory, you will be asked to enable it again at your next login.

.. note::

   Codes are computed from the current time, so both your device and the server have to agree on it. This is by far the most common reason for codes being refused; see :ref:`the FAQ <faq_2fa>`.

.. _dashboard:

Dashboard
=========

The dashboard is the page displayed after logging in. Its tiles give a quick access to the main features; each user only sees the tiles of the features they are allowed to use. Members see their own information, contributions and transactions; group managers also get shortcuts to the contributions and transactions of the members they manage, when their :ref:`roles <roles>` allow it.

Next to the tiles:

* administrators and staff members see the latest news of the Galette project,
* everyone sees the news of your association, when an **RSS feed URL** is set in the :ref:`preferences <man_preferences>`,
* administrators are invited to :ref:`register <telemetry>` their organization, until it is done or the panel is hidden.

Administrators and staff members can uncheck **Show dashboard on login** to go straight to the members list after logging in; this choice is kept by the browser. The dashboard remains available from the **Dashboard** menu entry.

At the top of every page, the language list changes the language of the interface.

A few banners may also be displayed at the top of the pages:

* **Maintenance**: the instance is in :ref:`maintenance mode <galettemodes>`; only the super administrator can log in, and is reminded of it,
* **Demonstration**: the instance runs in demonstration mode, some features are disabled,
* **Two-factor suspended**: the second factor has been :ref:`suspended <cli_twofactor_suspend>` for the whole instance, and nobody is asked for a code until the date its tooltip gives; displayed to the super administrator, administrators and staff members,
* **Superadmin**: you are logged in as super administrator, who is not a member.

When a new Galette release is available, an icon is displayed next to the version number at the bottom of the pages, for administrators and staff members.

.. _main_menu:

Main menu
=========

.. versionchanged:: 2.0.0

The main menu, on the left of the pages, only shows what you are allowed to reach. Its menus - **My Account**, **Members**, **Contributions**, **Management**, **Configuration** and **Public pages** - fold and unfold when you click on their title; plugins can add their own.

Entries of **Management** and **Configuration** are grouped in sections:

* **Management**: groups, documents, mailings and charts, then **Data** (exports and imports) and **Monitoring** (authentication attempts and logs),
* **Configuration**: settings and maps settings, then **Administration** (advanced configuration, administration tools and setup assistant), **Forms and lists**, **Reference lists**, **Templates** (PDF models and emails content), **Access and integrations** (roles, webhooks, API tokens, applications and plugins) and **Plugin settings**.

Turn **Compact menu** on, below the menu, to only display the icons of the menus; this choice is kept by the browser.

.. _menu_search:

Searching the menu
^^^^^^^^^^^^^^^^^^

The **Search in menu** field, at the top of the menu, finds pages as you type: menu entries, but also what the menu does not display, such as the tabs of the settings page or the forms of the dynamic fields. Entries are found from their name, their description, or a few other words: searching for "donation" finds the contributions types, for example. :kbd:`Enter` opens the first result.

From any page, :kbd:`/` or :kbd:`Ctrl+K` (:kbd:`⌘+K` on a Mac) brings you to this field; :kbd:`/` only works when you are not typing in a field. With the compact menu, a search button replaces the field, and opens it in a window.

.. image:: ../_styles/static/images/usermanual/menu_search.png
   :align: center
   :alt: Searching the main menu

.. _site_map:

Site map
^^^^^^^^

The **Site map** entry, at the end of the menu, lists every page of the menu on a single page, with what each one is for, and direct links to their tabs or forms. It is another way than the menu to reach a page, handy to discover what Galette offers, or when browsing with a screen reader.

.. image:: ../_styles/static/images/usermanual/site_map.png
   :scale: 50%
   :align: center
   :alt: Site map

Interface
=========

We do our best for the Galette interface to be:

* logical and consistent (you will always find icons at familiar places),
* web standards compliant (HTML and CSS valid),
* HTML semantic respectful,
* accessible (without any WCAG, WAI or equivalent tests run).

If you find places where one of those points is incorrect, do not hesitate to `open an issue <https://github.com/galette/galette/issues>`_ or to tell us on one of the channels of the `contact page <https://galette.eu/site/contact/>`_!

.. _history:

History
=======

Galette keeps a history of what happens: logins, failed logins, members added or changed, contributions, mailings sent... Administrators and staff members can read it from **Management**, then **Logs**.

.. image:: ../_styles/static/images/usermanual/history.png
   :scale: 50%
   :align: center
   :alt: Logs

Each line gives the date, the address the action came from, the user who did it, the action and a short description. The list can be filtered on a period, a member and an action.

**Flush the logs** empties the history, after a confirmation. This cannot be undone.

.. note::

   Actions are stored in the language of the user who did them: a history can therefore mix several languages.

.. _telemetry:

Telemetry
=========

.. versionadded:: 0.9

Galette proposes to send some telemetry information:

* **entirely anonymous**: no information about your association or your members is sent,
* **deliberately blurred**: we retrieve an estimation of members count, never a real count,
* sent by a **secured** way (`HTTPS`) on https://telemetry.galette.eu.

Data are sent from the first page displayed after an installation or an :ref:`update <update>`, then every week. A demonstration instance never sends any.

With those information, we can have a better knowledge of different usages of Galette, their number of member or contributions, plugins used, ...

This information is useful for the project development and promotion. **What will be sent?**, at the end of an installation or of an update, and **send**, in the preferences, describe the data and display them as they are sent.

.. image:: ../_styles/static/images/usermanual/telemetry_data.png
   :scale: 70%
   :align: center
   :alt: Preview Telemetry data

To disable telemetry, click on **Do not send** at the end of the installation or of the update, or on **Disable** in the preferences at any time. Nothing is sent anymore; sending data from the preferences enables telemetry again.

A year after telemetry has been disabled, the dashboard asks administrators whether to enable it again. Once answered, it is never asked again.

.. image:: ../_styles/static/images/usermanual/telemetry_reminder.png
   :scale: 70%
   :align: center
   :alt: Telemetry update reminder

It is also possible to register your association on the website, of course, not anonymously, but it is not possible to link telemetry and registration. New references are moderated.

You can update your registration information from Galette preferences. The form will be blank (because it is not possible to retrieve data you've sent) but all data will be updated because your instance has a unique registration identifier designed for that.

.. image:: ../_styles/static/images/usermanual/telemetry_prefs.png
   :align: center
   :alt: Telemetry from preferences

A panel on the dashboard offers administrators to register, until it is done. You can also choose to hide it.

.. image:: ../_styles/static/images/usermanual/telemetry_dashboard.png
   :scale: 70%
   :align: center
   :alt: Registration on dashboard
