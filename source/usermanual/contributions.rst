************************
Contributions management
************************

Galette allows you to manage contributions sent from your members. There are several types of contributions, and transactions are also proposed.

A transaction? What's that? Well, a simple example is better than a long text... We will use three members of a same association: Marc, Julie and Zac. Each one is member, independently of which group or else they are affected to, that does not matter.

Zac sends you a check to pay his own membership, Marc and Julie ones and also a donation to the association. In this case, Zac's check will be handled in a transaction attached to his account, and which will be distributed in four contributions, each one attached to corresponding member.

Another example: Pierre pays his own contribution, his transaction will only contain his membership and will be distributed in only one contribution.

If Pierre, Zac, Julie or Marc are late, you can send them a :ref:`reminder <reminders>` :p

Contributions
=============

A contribution can be a membership, a donation, a gift, ... Galette allows you to store all of that for each member.

**Contributions**, then **List of contributions** displays all contributions. The filters at the top of the list help to find some: by begin date, end date or date of record, on a period, and by payment type or contribution type. Click on **Filter** to apply them, and on **Clear filter** to come back to the whole list. The total amount of the contributions found is displayed under the list.

.. versionadded:: 2.0

   The **Contribution type** filter begins with **All membership fees** and **All donations**, then lists the types under **Membership fees** and **Donations**.

.. image:: ../_styles/static/images/usermanual/contributions_list_filters.png
   :scale: 50%
   :align: center
   :alt: Contributions list and its filters

.. _amounts:

Amounts
^^^^^^^

.. versionadded:: 2.0.0

Amounts are displayed with the :ref:`currency of the association <pref_currency>`, written the way the language of each user expects: ``€1,234.50`` in English, ``1 234,50 €`` in French.

In the forms of contributions, transactions, scheduled payments and contributions types, the amount is entered next to the symbol of the currency. A dot or a comma can separate the decimals. An amount cannot have more decimals than the currency has, nor more than two: none for the Japanese yen, for example. Amounts already stored with more decimals are kept as they are.

.. _contributions_mass_changes:

Mass changes
^^^^^^^^^^^^

.. versionadded:: 1.3.2

Several contributions can be changed at once, to fix a payment type entered wrongly on a whole batch, for example. Select the contributions in the list, then choose **Mass change** in the **For the selection:** menu above the list.

.. image:: ../_styles/static/images/usermanual/contributions_mass_change.png
   :scale: 50%
   :align: center
   :alt: Mass change selected contributions

Only a few fields can be changed this way:

* **Payment type**,
* **Record date**,
* **Comments**,
* contributions :ref:`dynamic fields <dynamic_fields>`, except file and repeatable ones.

Only fields with a checked checkbox at the beginning of the line will be changed; all other values of the contributions are kept as they are. A summary of the changes is displayed, and nothing is stored until you confirm it.

The member, the amount, the contribution type, the period and the transaction cannot be changed in mass: they have an effect on the member due date or on the transaction, and must be changed from each contribution.

.. note::

   The payment type of a contribution that has :ref:`scheduled payments <scheduled_payments>` cannot be changed. Such contributions are left untouched, and an error message gives their number; other selected contributions are changed anyway.

Members can be changed in mass from the members list as well; see :ref:`members mass changes <mass_changes>`.

.. _contributions_csv_import:

CSV import
^^^^^^^^^^

.. versionadded:: 2.0

Contributions can be imported from a CSV file, rather than entered one by one: a list of payments sent by a federation, a bank statement or the export of a payment platform, for example. This is done from the `Imports` menu entry, also used to :ref:`import members <csv_imports>`, and requires the **Import contributions** permission.

Download the model with the `Contributions model` button: it is an empty CSV file whose first line names every column the import knows. Remove the columns you do not need; the remaining ones can come in any order. Columns are separated with a semicolon, and the file must be encoded in UTF-8.

Each line must tell which member the contribution is for, from at least one of these columns:

* ``id_adh``: the identifier of the member in Galette,
* ``num_adh``: the member number,
* ``email_adh``: the email address,
* ``nom_adh`` and ``prenom_adh``: the last name and the first name, which come together.

When several of them are filled on a line, all must be those of the same member. A line that matches no member, or several members with the same name, is in error.

The other columns are:

* ``id_type_cotis`` (required): the contribution type, by its identifier or its label,
* ``montant_cotis``: the amount, required for a membership fee,
* ``type_paiement_cotis``: the payment type, by its identifier or its label; the default payment type of the preferences is used when empty,
* ``date_enreg``: the record date, today when empty,
* ``date_debut_cotis``: the start date; when empty, it is the one the contribution form would propose,
* ``date_fin_cotis``: the end date of a membership; when empty, it is calculated from the start date,
* ``duree_mois_cotis``: the membership extension in months, only when memberships are extended by a number of months, and when no end date is given,
* ``info_cotis``: a comment.

Dates are entered as in Galette forms, or as ``YYYY-MM-DD``.

Send the file and select it in the `Existing files` section, then use the `Import contributions` button. As for members, the `dry run` checkbox is checked per default: the file is entirely checked, the number of contributions that would be created is displayed, and nothing is stored.

.. image:: ../_styles/static/images/usermanual/contributions_import.png
   :scale: 50%
   :align: center
   :alt: Import contributions from a CSV file

A file is imported as a whole, or not at all. Every error is listed with its line number; nothing is stored until all of them are fixed.

Contributions that already exist are errors as well, so the same file cannot be imported twice:

* a membership fee whose period overlaps another membership of the member,
* a membership fee without start date, when the member already has one of the same type and amount recorded the same day,
* a donation of the same type, amount and date for the same member.

.. note::

   Filling the dates in the file is the safest way to have duplicates detected: a membership fee without dates begins when the current membership of the member ends.

Imported contributions behave as the ones entered from the form, :ref:`webhooks <webhooks>` included, but members are not sent the new contribution email. Transactions, scheduled payments and dynamic fields of contributions cannot be imported.

Contributions types
^^^^^^^^^^^^^^^^^^^

Contributions are entirely configurable. There are two main types of contributions in Galette:

* the ones that extend a membership (a monthly or yearly membership for example),
* the ones that do not extend membership, like donations.

Contribution types management allows you to define a label, and if it extends the membership or not.

See :ref:`contributions types <contributions_types_list>` to manage them.

.. _reminders:

Reminders
^^^^^^^^^

Emails models to remind due dates are available from the emails contents ("Impending due date" and "Late due date").

The reminder button from the dashboard or the reminders entry of the menu will give you access to the reminders management interface.

.. image:: ../_styles/static/images/usermanual/reminders.png
   :scale: 50%
   :align: center
   :alt: Reminders management interface

Two categories can be selected:

* members whose due date is close,
* members whose due date is in the past.

Per default (this is currently not configurable), reminders are sent one month, then seven days before the due date; and then one and two months after the due date expiration. Reminders are stored in the database, if you never sent any reminder, all matching members will be reminded.

Galette will tell you if some members do not have an email address, you can print labels for those ones.

.. versionadded:: 2.0.0

   A member who has no email address, but has parents, is reminded :ref:`through all of them <parents_messages>`: each parent receives the reminder.

.. versionadded:: 1.3.0

   Reminders obey the :ref:`sending limits <mail_throttling>`, following the very same rule as :ref:`mass mailings <mailing_queue>`: as long as no hourly or daily quota is set, they are sent while the page loads, exactly as they always were.

   Each reminder stays an individual message, written in the language of its recipient, either way. The quota counters are shared with mass mailings.

Finally, it is possible to automate reminders with a cron task which will call the ``galette/cron/reminder.php`` file. If you want reminders to be sent every day at 8:30 AM, then you can add a ``/etc/cron.d/galette`` file (on Fedora and similar, look at your system documentation to know how to add a crontab) with the following content:

::

   30  8  *  *  *  apache /usr/bin/php -f /var/www/galette/cron/reminder.php

The script queues the reminders that are due, then drains the queue itself, respecting the same limits. It stays silent unless something failed, so cron only writes to you when there is a reason to.

The :ref:`cron command <cli_cron>` sends the reminders as well, along with the other scheduled tasks of Galette: a single cron task is then enough for the whole instance.

.. versionadded:: 2.0.0

   Since the ``cron`` command runs every few minutes, it does not send reminders before the hour set in the :ref:`email preferences <pref_email>`, 08:00 by default: due reminders go out on its first run after that hour, not right after midnight. The ``reminder.php`` script and the reminders page send at once.

Invoices and receipts
^^^^^^^^^^^^^^^^^^^^^

In the contributions list, open the actions menu (**⋮**) of a contribution, then choose **Export as PDF** to generate its invoice or its receipt.

You can customize the PDF using :ref:`PDF models <pdf_models>`.

.. _scheduled_payments:

Scheduled payments
^^^^^^^^^^^^^^^^^^

.. versionadded:: 1.1.0

It is possible to dispatch a contribution among one or several scheduled payments. All you have to do is to select **Payment schedule** as payment type in your contribution; Galette will propose you to create an attached scheduled payment.

.. image:: ../_styles/static/images/usermanual/contributions_add_scheduled_payment.png
   :scale: 50%
   :align: center
   :alt: Add scheduled payment to a contribution

By default, the entire remaining amount will be set into scheduled payment, but you can enter whatever you want. You can also select any payment type (except **Payment schedule**).

When you edit a contribution that already has attached scheduled payments, you can see a summary, and you can also see list of entries.

.. image:: ../_styles/static/images/usermanual/contributions_edit_scheduled_payment_summary.png
   :scale: 50%
   :align: center
   :alt: Summary of scheduled payments

.. image:: ../_styles/static/images/usermanual/contributions_edit_scheduled_payment_list.png
   :scale: 50%
   :align: center
   :alt: List of attached scheduled payments

Transactions
============

As seen in the example from this chapter introduction, a transaction is a global payment for a member.

Only a few information are required to add a new transaction:

* a description,
* the originator,
* the date (current date per default),
* the amount.

A payment type can also be set on the transaction; the cash, check or transfer that paid it, for example.

.. image:: ../_styles/static/images/usermanual/transactions_list.png
   :scale: 50%
   :align: center
   :alt: Transactions list

Each transaction is dispatched among contributions, in the limit of the transaction amount. A transaction has itself no effect on members due dates.

.. image:: ../_styles/static/images/usermanual/transactions_add.png
   :scale: 50%
   :align: center
   :alt: Add a transaction

After adding a new transaction, you will be redirected to a new contribution creation. If this new contribution does not dispatch the remaining amount of the transaction, Galette will propose you to create another one. Per default, the amount of a new contribution from a transaction will be the remaining amount of the transaction.

.. image:: ../_styles/static/images/usermanual/transactions_add_cotisation.png
   :scale: 50%
   :align: center
   :alt: Add a contribution linked to a partially dispatched transaction

Of course, it is also possible to edit a transaction:

.. image:: ../_styles/static/images/usermanual/transactions_edit.png
   :scale: 50%
   :align: center
   :alt: Transaction edition

You can also attach an existing contribution instead of creating a new one.

.. image:: ../_styles/static/images/usermanual/transactions_edit_add_contrib.png
   :scale: 50%
   :align: center
   :alt: Add an already existing contribution to a transaction

.. _dropdown_members:

Members selection
=================

.. versionadded:: 0.9.2

The dropdown list to choose a member is available from contributions and transactions (as well as from several plugins) displays only a few members, for performances reasons.

.. image:: ../_styles/static/images/usermanual/dropdown_members.png
   :align: center
   :alt: Dropdown members list

You can display more members using arrow buttons or entering any text (this will search in first name, last name and identifiers).
