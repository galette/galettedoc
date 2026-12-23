.. _man_reference_lists:

***************
Reference lists
***************

Several lists are used all over Galette: the statuses of the members, the kinds of contributions, the payment types, the titles. Galette comes with ready to use values, that you can adapt to your association from the **Configuration** menu.

All those lists work the same way:

* the last line of the list, or the **Add** button, adds a new entry,
* **Edit**, in the actions menu (**⋮**) of an entry, changes it,
* for statuses, contribution types and payment types, **Translate**, in the same menu, gives the entry a name in every language your members use,
* **Delete**, in the same menu, removes an entry. An entry that is still in use, for example a status still given to some members, cannot be deleted.

.. _user_statuses:

User statuses
=============

**Configuration**, then **User statuses**.

The status tells the role of a member in your association: president, treasurer, active member, benefactor member... Each member has one status.

.. image:: ../_styles/static/images/usermanual/lists_statuses.png
   :scale: 50%
   :align: center
   :alt: User statuses

Each status has a **name** and a **priority**. The priority orders the statuses in the lists, and it decides who belongs to the staff:

.. note::

   Members with a status priority lower than 30 are **staff members**: they get the **Staff member** role, which lets them manage members, contributions and mailings by default. With the default statuses, this is the case for the president, the vice-president, the treasurer and the secretary.

   See :ref:`roles <roles>` for what staff members can do.

The **Non-member** status is given to new members unless another **Default membership status** is set in the :ref:`preferences <man_preferences>`; it cannot be deleted.

.. _contributions_types_list:

Contributions types
===================

**Configuration**, then **Contributions types**.

Contribution types describe what your members pay: annual fee, reduced fee, donation...

.. image:: ../_styles/static/images/usermanual/lists_contributions_types.png
   :scale: 50%
   :align: center
   :alt: Contributions types

Each type has:

* a **name**,
* a **description**, to explain for example who the type is meant for,
* an **amount**: when a contribution of that type is added, this amount is proposed, and can still be changed. Leave it empty if the amount varies,
* a **kind**: **Membership fee** or **Donation**, chosen first,
* a **membership extension**, for membership fees only: how a contribution of that type extends the membership of the member.

.. image:: ../_styles/static/images/usermanual/lists_contribution_type_form.png
   :scale: 50%
   :align: center
   :alt: Editing a contribution type

.. versionchanged:: 2.0

   A contribution type is a membership fee or a donation. Donations never extend the membership, so the **No** membership extension is gone.

The choices of **Membership extension** depend on the :ref:`preferences <man_preferences>`:

* when a **Default membership extension** is set, **As set in preferences** extends the membership by that duration, shown in brackets: 12 months for example. A number of months, from 1 to 11, extends it by that duration instead; use it for a monthly or quarterly membership,
* when a **Beginning of membership** is set, all memberships start on the same day of the year: the only choice is **Until the end of the membership period**, with the end of the period in brackets.

See :doc:`contributions management <contributions>` to record contributions.

.. _payment_types_list:

Payment types
=============

**Configuration**, then **Payment types**.

Payment types are the ways your members pay: cash, check, credit card, transfer...

.. image:: ../_styles/static/images/usermanual/lists_payment_types.png
   :scale: 50%
   :align: center
   :alt: Payment types

You can add your own, for example a local currency or holiday vouchers. The payment types provided with Galette can be renamed or translated, but not deleted: some of them are used by Galette itself, like **Payment schedule** for :ref:`scheduled payments <scheduled_payments>`, or by plugins.

.. _titles_list:

Titles
======

**Configuration**, then **Titles**.

Titles are displayed before the name of the members: Mr., Mrs....

.. image:: ../_styles/static/images/usermanual/lists_titles.png
   :scale: 50%
   :align: center
   :alt: Titles

Each title has a **short form** (*Mr.*), displayed before the name of the members, and an optional **long form** (*Mister*). **Mr.** and **Mrs.** cannot be deleted.
