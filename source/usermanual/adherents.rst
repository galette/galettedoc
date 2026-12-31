.. _man_adherents:

******************
Members management
******************

One of the first contacts with Galette interface after the installation, login and dashboard will be members list, main part of the system. Of course, this list will be empty for now :)

Let's start by creating a new member. As everywhere in Galette, mandatory fields are marked with a red asterisk; all other are optional. Different parts of the page (`Identity`, `Contact information`, `Galette related data` and maybe `Dynamic fields`) can be retracted clicking on their respective title.

.. image:: ../_styles/static/images/usermanual/add_member.png
   :scale: 50%
   :align: center
   :alt: `Identity` screen part adding member

.. image:: ../_styles/static/images/usermanual/edit_member.png
   :scale: 50%
   :align: center
   :alt: `Identity` screen part editing member

On date fields, you can access a calendar:

.. image:: ../_styles/static/images/usermanual/calendar.png
   :align: center
   :alt: Date selection

When storing a member (or any other object in Galette), page will be reloaded with all information you've entered (excepting passwords).

Picture
^^^^^^^

A picture can be added to each member card, in JPEG, PNG, GIF or WebP format. When **Force member picture ratio** is checked in the :ref:`preferences <man_preferences>`, pictures are resized and cropped to the chosen ratio; the **Cropping focus** option of the form tells which part of the picture to keep.

Member card
^^^^^^^^^^^

Besides the information of the form, the member card lists the groups the member belongs to or manages and, to those who can manage roles, the :ref:`roles <roles>` given to them. Their :ref:`position <maps_positions>` is displayed beside the card when maps are enabled.

.. _member_homonyms:

Members with the same name
^^^^^^^^^^^^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

Galette checks no other member has the same name before a member is added, or when the name or surname of a member changes. Names are compared whatever their case, accents, hyphens, apostrophes or spaces, and name and surname may be swapped: "Jean-Pierre Dupont" and "DUPONT jean pierre" have the same name.

When such members exist, nothing is stored: the form is displayed again with what you entered, and lists them above the form:

* each member links to their card, opened in a new tab, and shows their birth date when it is known; **Same birth date** flags the ones born on the same day,
* members you are not allowed to see, out of the groups you manage for example, are only counted, without their name,
* check **This is another person, store anyway** and store again to add the member.

.. image:: ../_styles/static/images/usermanual/member_homonyms.png
   :scale: 50%
   :align: center
   :alt: Warning about a member with the same name

A member registering from the public pages, or adding one of their children, is never warned: the member is stored, and nothing tells them someone already has this name. Members with the same name are then written in the history, and listed in the email sent to the administrators.

This check can be turned off from the :ref:`preferences <pref_parameters>`.

Duplicate, remove
^^^^^^^^^^^^^^^^^

From a member card, **Duplicate** opens the form of a new member, filled in with the information of the current one; useful for members of a same family or a same company.

Members can be removed one by one from the actions of the list, or several at once from the **For the selection:** menu.

.. warning::

   Removing a member also removes their picture, contributions, transactions, reminders and dynamic fields values, and removes them from their groups. This cannot be undone. To keep the history of your association, you may rather set the account as inactive.

Members list
============

Members list allows you to:

* filter and order members,
* display members card,
* removals,
* send mailings,
* generate PDF labels,
* generate PDF attendance sheets,
* generate PDF members cards,
* CSV exports,
* mass changes,
* mass add contributions.

Each possible action per member is grouped at the end of the line, actions designed to be applied on a selection are in the **For the selection:** menu above the list. Plugins may add entries in both cases.

.. image:: ../_styles/static/images/usermanual/members_list.png
   :scale: 50%
   :align: center
   :alt: Members list

Filter and select members
^^^^^^^^^^^^^^^^^^^^^^^^^

Filtering members list is documented in :ref:`search section <search_galette>`. All possibilities can be used with actions on selection.

.. _mass_changes:

Mass changes
^^^^^^^^^^^^

.. versionadded:: 0.9.1

Members selected in list can be edited (partially) at once.

.. image:: ../_styles/static/images/usermanual/mass_modif_selected_members.png
   :scale: 50%
   :align: center
   :alt: Mass change selected members

Only fields with a checked checkbox at the beginning of the line will be changed. A summary will be displayed.

.. image:: ../_styles/static/images/usermanual/mass_modif_selected_members_recap.png
   :scale: 50%
   :align: center
   :alt: Summary of changes

Ordering
^^^^^^^^
It is possible to order members list on following fields:

* name,
* nickname,
* status,
* contribution status,
* modification date,
* dynamic fields displayed in the list, except repeatable and free text ones.

In the list, a green icon identifies **sponsors**: the members who made a donation during the current period. The **Show legend** link explains all the icons of the list.

Most of the times, the result is transparent. Just note ordering on `status` will use status priority and ordering on `contribution status` will use creation date, contribution exemption and due date;

.. versionadded:: 1.3.2

Members whose dynamic field is empty always come last, whatever the order direction. A choice field is ordered as its choices are defined, not alphabetically.

.. _csv_export_fields:

Configure CSV fields
^^^^^^^^^^^^^^^^^^^^

Per default, CSV export for a members selection will provide same fields as the ones that are displayed on screen. It is possible to change this behavior by specifying yourself which fields must be exported in the ``galette/config/local_export_fields.inc.php`` file. If for example you only want identifier, first and last member names, the content of the file will be:

.. code-block:: php

   <?php
   $fields = array(
       'id_adh', 'nom_adh', 'prenom_adh'
   );

.. versionadded:: 1.3.1

The export ends with two columns listing the groups of each member: `Groups` and `Managed groups`. Groups are written with their full name (``Parent / Child``) and separated with a pipe (``|``), the format the :ref:`import <csv_imports_groups>` expects. Users whose roles are granted for some groups only see those groups. Use the ``groups`` and ``groups_managed`` keys to keep those columns in the ``local_export_fields.inc.php`` file.

.. versionadded:: 2.0.0

A `Parents` column follows, with the identifiers of the :ref:`parents <linkmembers>` of each member, separated with a pipe (``|``) as well. Its key is ``parents`` in the ``local_export_fields.inc.php`` file; the former ``parent_id`` key still works.

.. _emailing:

E-Mailing
=========


From Galette, you can send mailings to a selection of members. Each sent mailing is stored in order to be reused, so you can select a stored mailing to be used as a template, retrieving selected members list, mailing subject and contents.

To send a new mailing, select members from the list and then choose **Mail** in the **For the selection:** menu above the list. If some of selected members do not have an email address, Galette will propose you to print corresponding labels.

.. image:: ../_styles/static/images/usermanual/mailing_selected_members.png
   :scale: 50%
   :align: center
   :alt: Selected members for mailing

.. versionchanged:: 1.3.2

The **Manage selected members** button lets you change the recipients from the mailing form: search a member by name or ID to add them, or remove one from the list. Changes are applied once validated.

.. image:: ../_styles/static/images/usermanual/mailing_recipients.png
   :scale: 50%
   :align: center
   :alt: Manage mailing recipients

.. versionchanged:: 1.3.1

Mailings are always sent with the sender name and address set in the :ref:`email preferences <pref_email>`; they can no longer be changed when sending a mailing.

Once the subject has been filled, you can work on the contents. You can send email in text only, or in HTML (keep in mind sending HTML messages by mail is often not the way to go). A simple HTML WYSIWYG editor is provided.

Once the HTML editor is enabled, the checkbox to handle HTML tags is automatically checked, remember to check the box if you do not use the editor but want to send HTML!

.. warning:: Even if Galette is able to send HTML emails, this is discouraged. Messages length will be way larger (for almost nothing), and some (like me!) read their emails as text only. That is why Galette will **always** provide a text version of HTML emails.

It is also possible to add attachments, just click on the `Add attachment` button in that attachments section. If your browser is compatible, you can add several files at once (using `Shift` and `Ctrl` keys).
All attachments are stored on disk, under a directory named with the mailing identifier (automatically defined from database).

Each attachment has a maximum size of its own, which you can :ref:`change from the advanced configuration <upload_sizes>` page.

Only files whose extension is in the list of :ref:`allowed extensions <upload_extensions>` can be attached.

`Preview` button let you preview your message before sending it.

.. image:: ../_styles/static/images/usermanual/mailing_preview.png
   :scale: 50%
   :align: center
   :alt: Preview message

Any started emailings will be stored in your session to be retrieved in the future. An icon will be displayed in pages titles when a mailing is in progress and will provide a link to go to it.

If you want, you can cancel this mailing using the `Cancel mailing` button, it will be deleted from your session. If you want to store it for a longer time, you can add the `Save` button. It will then be stored in the mailings list, and you will be able to grab it later.

.. _mailing_queue:

Sending large mailings
^^^^^^^^^^^^^^^^^^^^^^

.. versionadded:: 1.3.0

By default, a mailing is a single message, sent right away, carrying every recipient in blind copy - but mail servers restrict what one message may carry, and how fast you may send.

.. warning::

   Using your "personal" SMTP provider is often not a good idea; dedicated services are better suited for large mailings.

   And you even may have limits on a dedicated service.

Galette :ref:`sending limits <mail_throttling>` changes what happens once you confirm the sending:

* with a **batch size** set, Galette splits the recipients into several messages of at most that size, and waits the configured delay between two of them. Sending stays synchronous: the confirmation comes once everything has left,
* with an **hourly or daily limit** set, sending cannot be done in one go any more. Galette stores the mailing, queues one entry per recipient, and takes you to a progress page.

The progress page sends the mailing batch after batch and shows how far it is: recipients sent, remaining and failed, and what the quota has consumed so far. Leave it open until it announces the mailing has been sent.

.. image:: ../_styles/static/images/usermanual/mailing_queue.png
   :scale: 50%
   :align: center
   :alt: A mailing being sent, halfway through its queue

Nothing is lost if you close it, or if the quota runs out before the end: the queue is stored in database. The page then tells you sending will resume later, and the remaining recipients go out either when you open the mailing again, or from a :ref:`drainer running outside the browser <mailing_queue_cron>`.

.. note::

   The progress page is the only thing a queued mailing *needs*. Galette proposes alternative methods to :ref:`drain the mail queue <mailing_queue_cron>` we really recommend ;-)

A queued mailing is stored in the history right away, and only counts as **sent** once its last recipient has left the queue.

Mailings history
^^^^^^^^^^^^^^^^

.. note:: When you start a mailing, it is stored into your session. Session ends when users log out, or on a server defined timeout. Mailing history stores the mailing in the database, this ensure it will always be available in the future.

Every sent mailing is stored into the database, and can be used as a template to write a new one. In this case, a new mailing will be created using information from the history, and the original one will be kept as is.

Mailings can be stored before they are sent. In this case, it is possible to continue it later. When you use history on a draft mailing, original entry will be replaced on sending.

When you use an existing history entry, here are the information that will be used:

* recipients,
* attachments,
* subject,
* message,
* html/text flag.

.. _public_mailings:

Public mailings
^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

A mailing is private by default: only its recipients receive it. You can also make it public, for example to let future members read the newsletters sent before they joined. Public mailings are listed on a :ref:`public page <public_mailings_page>`.

To make a mailing public, turn on **Public mailing** below the message when you write it. It is displayed on the public page once it has been sent.

You can change your mind after the mailing has been sent, or publish an older one. In the mailings list, open the actions menu of the mailing, then choose **Make public** or **Make private**. The **Public** column shows which mailings are public.

.. warning::

   Attachments follow the message: when a mailing is public, anyone who can see the public page can download them. Check that neither the message nor the attachments contain personal information before you make a mailing public.

Both the switch and the actions require the *Browse and delete sent mailings* :doc:`permission <roles>`. Without it, you can still send mailings, but they are private.

A saved draft keeps your choice when you continue it later. When you use a sent mailing as a template, the new one is private, even if the original is public.

.. _csv_imports:

CSV imports
===========

It is possible to import member data from a predefined model. A default model is provided, but you can configure it to suit your needs, using the `Imports` menu entry.

Contributions can be imported from the same page; see :ref:`contributions CSV import <contributions_csv_import>`.

Model
^^^^^

Import model defines fields and their order in a CSV file. When importing, current model will be used to check your CSV file integrity.

To configure the model, click on the `Configure import model` button from the UI.

.. image:: ../_styles/static/images/usermanual/csv_import_default_model.png
   :scale: 50%
   :align: center
   :alt: Default import model

If proposed model is not ok for you, open the `Change model` tab and choose your fields:

.. image:: ../_styles/static/images/usermanual/csv_import_selection_model.png
   :scale: 50%
   :align: center
   :alt: Import model configuration

Once you have selected your fields, click on the `Store new model` button.

Dynamic fields of the members can be imported as well, except file fields. A :ref:`repeatable field <dynamic_fields_repeat>` gets one column per value; a field with no limit gets 10 columns.

When in the current model tab, you can download an empty model from the `Generate empty CSV file` button. Of course, you can change model if you want, or remove it to get the default model back.

.. _csv_imports_groups:

Groups
^^^^^^

.. versionadded:: 1.3.1

Once at least one group exists, two more fields can be added to the model:

* **Groups**: the groups the member belongs to,
* **Managed groups**: the groups the member manages.

Several groups are separated with a pipe (``|``) in the same cell, for example ``Section 33|Section 47``. A group can be named:

* **by its name**, when no other group has the same name,
* **by its full name** otherwise, with its parents, each followed by a slash surrounded by spaces, for example ``Federation / Section 33``.

An unknown group, or a name several groups share, stops the import; the error message gives the line and, for a shared name, the full names to choose from. An empty cell attaches the member to no group.

.. _csv_imports_parents:

Parents
^^^^^^^

.. versionadded:: 2.0.0

Add the **Parents** field to the model to attach imported members to their :ref:`parents <linkmembers>`. The cell contains the identifiers of the parents, separated with a pipe (``|``), for example ``12|15``. An empty cell attaches the member to no parent.

Parents must already exist in Galette: import them first, then use their identifiers in a second file. An identifier that is not the one of a member, or a member who cannot be a parent, stops the import.

.. note::

   The header of a CSV export is translated, while the import only relies on columns order in the model: an exported file has to be adapted before it can be imported again.

Import
^^^^^^

Once you have retrieved and filled the empty file, you have to send it using the form `Upload new file`. At this step, Galette will check your file extension is ``csv`` (or ``txt``) and its size does not exceed the :ref:`maximum size allowed for imports <upload_sizes>` (2 Mo by default).

.. note::

   If you want to import a huge file, you can put it from your FTP client in the ``galette/data/imports`` directory, or split it into several smaller files you can import one by one.

Sent files are listed in the `Existing files` section. You can show, remove or import it:

.. image:: ../_styles/static/images/usermanual/csv_import_select_file.png
   :scale: 50%
   :align: center
   :alt: Select and import file

The `dry run` checkbox (checked per default) is designed to test your file data are valid (mandatory fields filled, data formatting is correct, ...) without storing anything in the database.

.. versionchanged:: 1.3.1

When one line is incorrect, nothing from the file is stored in the database. Using the dry run first is still advised, to fix all errors before importing.

Galette displays error messages if something went wrong, in dry-run mode or not. A successful dry run says nothing has been stored.

.. versionadded:: 2.0.0

Rows with the same name as an existing member, or as a previous row of the file, are listed as well, compared as on the :ref:`member form <member_homonyms>`. **Rows with the same name as a member** tells what to do with them:

* **Stop and list them**, the default: nothing is imported; each row is listed with the members or rows having the same name,
* **Skip them**: other rows are imported; skipped rows are listed, and counted,
* **Import them anyway**: rows are imported as any other one, and still listed.

A dry run behaves as the import would. Galette remembers your choice for the next imports. This choice is not offered when the check is turned off in the :ref:`preferences <pref_parameters>`.

.. note::

   You may see mandatory missing fields even if import is ok. This may happen when all the fields you set as required in Galette configuration are not listed in your import model.

.. _linkmembers:

Links between members
=====================

.. versionadded:: 0.8.2

You can link several members to a "parent" one. This may be used to store families for example, or members of a same company. You can access children members from the parent, and parent from the children.

You can add as many children as you want for a member, but a child cannot become a parent.

Attaching a member to a parent, or detaching it, requires the *Manage members administrative information* permission, see :ref:`roles <roles>`.

The other interesting point of this system is you can retrieve some information from the parent when sending mailings or labels. In the children members, email and postal addresses automatically become optional, whatever the configuration says. If any of those information is missing, it will be retrieved from the parent.

.. note:: Members without email addresses cannot use the "retrieve password" feature. This does not affect the uniqueness email constraint in the database.

.. versionchanged:: 2.0.0

A member can be attached to several parents, for example when they are separated. All parents see the card of the child; you choose, for each of them, :ref:`whether they can change it <parents_rights>`. There is still a single level: a parent has no parent, and a child has no children.

The card of a member shows their **Parents** or their **Children**, with links to the cards you are allowed to see.

To change them, edit the member and click on the button beside the list. When the list is empty, use **Manage parents** or **Manage children** instead. A child can therefore be attached from its own form, or from the form of a parent. This also works when you create a member.

.. image:: ../_styles/static/images/usermanual/member_parents.png
   :scale: 50%
   :align: center
   :alt: Parents in the card of a member being edited

In the window that opens:

* to attach a member, search for them by name or ID, then click on **Add**,
* to choose what a parent can do, use the list on their row: **Can edit the profile**, the default, or **Read only**,
* to detach a member, click on the cross beside their name; **Cancel** keeps them attached.

.. image:: ../_styles/static/images/usermanual/member_parents_edit.png
   :scale: 50%
   :align: center
   :alt: Window to change the parents of a member, and what each of them can do

Close the window, then **save the form**: nothing is stored before.

Those who do not have the *Manage members administrative information* permission, parents included, only see the lists.

When a member has no email or postal address, their card shows the one of the parent attached first, among those who have one. If the email address comes from a parent, the card says so: **Email of** is followed by the name of that parent. Messages and letters :ref:`reach every parent <parents_messages>`.

The only parent of a member cannot be removed: detach the child first, or remove both together.

When you update Galette from a previous version, members remain attached to the parent they had.

.. _parents_rights:

What parents can do
^^^^^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

A parent who **can edit the profile** changes the card of the child as their own.

A **read only** parent sees the card of the child and its picture, its contributions and its transactions. They can also print its member card and its adhesion form, when **Allow members to print card ?** is checked in the settings. But they cannot:

* change the card,
* change the username or the password of the child,
* confirm the email address of the child.

In the card of the child, **(read only)** follows the name of such a parent. Only those who manage the member, and that parent, see it: the other parents are not told.

Parents cannot change what they can do, nor what another parent can do: this requires the *Manage members administrative information* permission. After an update from a previous version, every parent can edit the profile of their children, as before.

A parent who can edit the profile can also :ref:`invite another member <my_family>` to become a parent of the child, and choose what they will be able to do. The invited member becomes a parent once they have accepted, and is then a parent like any other: only those who manage members can detach them, or change what they can do. This depends on a permission, see :ref:`roles <roles_own>`.

.. _parents_messages:

Writing to the parents
^^^^^^^^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

A member who has no email address is reached through all their parents, whatever they can do:

* :ref:`reminders <reminders>`, contribution receipts and account emails are sent to each parent, in a message of their own,
* :ref:`mailings <emailing>` are sent to the address of each parent. The member still is a single recipient in the list.

The email sent when an account is created is an exception: it holds the link to set the password, so only the parents who can edit the profile receive it.

A member who has no postal address gets one :ref:`label <printing_labels>` for each different address of their parents. Parents who live together get a single one; in the same way, parents who share an email address get a single message.

A parent never gets the contact details of another one: on the card of their child, and in the messages they receive, they only find their own. This does not apply to parents who also manage the member.

With a :ref:`sending limit <mail_throttling>`, each address counts.

.. _member_2fa_reset:

Resetting a second factor
=========================

.. versionadded:: 1.3.0

A member who lost the device computing their codes, and has no :ref:`recovery code <man_2fa>` left either, cannot log in anymore. From the member page, users granted the *Send members new password links, reset their two-factor authentication* permission - administrators and staff members by default, see :ref:`roles <roles>` - can reset their second factor: the secret and the remaining recovery codes are dropped, and the member logs in with their password alone until they enrol again.

A reset only ever goes downwards. Your own second factor is not reset from here -- use your own page, which asks for a code first, so that a session somebody else found open cannot remove it. Only an administrator can reset a staff member's, and only the super administrator can reset an administrator's.

.. warning::

   Do check who is asking. Resetting a second factor removes a protection, and a phone call claiming to be a member is exactly how somebody would go about getting one removed. The reset is recorded in the history, with who did it and for whom.

Impersonating
=============

.. versionadded:: 0.9

Some issues may be related to a particular account, because of its ACLs, groups, ... In this case, it is unfortunately frequent to see some credentials sent by insecure emails; which should really be avoided.

As super administrator user, you will see an extra **Impersonate** entry in the actions menu (**⋮**) of the members list, allowing you to log in as selected user without his credentials. Once you've impersonated the user, you can reproduce the issue and fix it or get all required information to report the issue upstream.
