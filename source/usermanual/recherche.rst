.. _search_galette:

******
Search
******

Every executed search will be conserved during your session. You can change a parameter or else, and come back to the list, you will find all your previous search parameters.

Filtering members list
======================

The form at the top of the members list allow you to make some search among members. The :ref:`advanced search <advsearch>` provides more criteria and possibilities.

.. image:: ../_styles/static/images/usermanual/list_members-filter.png
   :scale: 50%
   :align: center
   :alt: Filter members list

You can filter on:

* a full text search on one of the following information:

  * name (first name, last name and nickname),
  * member number,
  * member identifier,
  * company name,
  * address (address, address continuation, zipcode, town and country),
  * email and instant messaging addresses (email address, website URL, and all direct messaging addresses),
  * job position,
  * information (public information and - for administrators and staff members only - private information).

* a member status:

  * all members,
  * up to date members,
  * closes expiries (members whose membership expires in 30 days)
  * latecomers,
  * members whose never had a membership,
  * staff members,
  * administrators,
  * non members (members whose status is *Non-member*).

* a status of the account:

  * all accounts,
  * active accounts,
  * inactive accounts.

* group affiliation, or members that do not belong to any group,
* presence or absence of an email address.

All filters can be combined, giving you the ability to search among your active members whose have an email address and whose name contains a "a" ;)

.. _advsearch:

Advanced search
===============

Advanced search can be found in the main menu and propose an certain amount of fields types, related to members or their membership. The screen is separated into six parts (you can reduce individually):

* **simple search** which recall all filters present in the members list,
* **advanced search** which proposes extra fields on members that can be of use,
* **advanced groups search** (experimental) which allow to search members belonging to all, or to any, of several selected groups,
* **within contributions** allowing search on members contributions,
* **membership over a period**, which finds members from their membership history,
* **free search** (experimental) which allow to select any member field possible, including dynamic fields, and which will automatically adapt to selected field; a field can also be searched as empty, or not empty. You can add and remove lines to refine search.

.. image:: ../_styles/static/images/usermanual/advanced_search.png
   :scale: 50%
   :align: center
   :alt: Advanced search

.. _relative_dates:

Relative dates
--------------

.. versionadded:: 1.3.1

Every date of the advanced search can be a date relative to the day the search is run, instead of a fixed date. This applies to the dates of the **advanced search** and **within contributions** parts, to the date fields of the **free search**, including dynamic fields, and to the date dynamic fields of contributions.

Click on the button next to a date field to switch to a relative date, and click on it again to come back to a fixed date. A relative date is a reference date, optionally shifted by a number of days, weeks, months or years, forward (``+``) or backward (``-``). Reference dates are:

* **today**,
* **start of the month** and **end of the month**,
* **start of the year** and **end of the year**,
* **start of the membership period** and **end of the membership period**.

.. image:: ../_styles/static/images/usermanual/search_relative_dates.png
   :scale: 50%
   :align: center
   :alt: Relative dates in advanced search

The membership period is only known when memberships share the same beginning date (**Beginning of membership** in :ref:`preferences <pref_parameters>`). When memberships are extended for a number of months from the contribution instead, there is no common period, and those two reference dates are not offered.

Some examples:

* **Insurance certificates expiring within a month**: on a date dynamic field, a due date between *today* and *today + 1 month*,
* **Adult members**: birth date before *today - 18 years*,
* **Contributions of the current period**: contribution begin date after *start of the membership period*.

A relative date is computed again each time the search is run: a :ref:`saved search <saved_searches>` using *today + 30 days* always lists what is due within 30 days, whatever the day it is executed. Months and years are added calendar-wise: one month after January 31st is the last day of February.

.. _membership_periods:

Members of a membership period
------------------------------

.. versionadded:: 1.4.0

The **membership over a period** part of the advanced search finds members from their membership history: who was a member during a given season, for a grant application for example, or who has been a member for long enough to vote at a general meeting.

* **Had a membership**: finds members with a membership contribution overlapping a period. Pick it from the list, which fills in both dates, or enter the dates. Periods of the list go from one **Beginning of membership** date to the day before the next one, and are named after their years (``2024/2025``, or ``2025`` when they begin on January 1st); when memberships are extended for a number of months from the contribution instead, they are calendar years. One of the dates can be left empty, and both can be :ref:`relative dates <relative_dates>`.
* **First membership**: finds members whose very first membership contribution began between the two dates.

Only membership contributions count; donations are ignored. Some limits are to be kept in mind:

* members exempted from dues have no membership contribution, they are never found,
* removing a member also removes their contributions: figures of a past period decrease when members are removed afterwards,
* **First membership** only looks at the first contribution: it does not check memberships have been renewed every year since.

Some examples:

* **Members of the current season**: *start of the membership period* and *end of the membership period* as membership dates, stored as a :ref:`saved search <saved_searches>` to be run again each season,
* **Members allowed to vote at the general meeting**, when the statutes require one year of membership: the current period as membership dates, and a first membership before *today - 1 year*; then select the whole list and print an :ref:`attendance sheet <attendance_sheet>`.

The :ref:`charts <charts>` page shows the number of members of each period, counted the same way.

.. _saved_searches:

Saved searches
==============

.. versionadded:: 0.9.3

Every search on members can be stored (with a name) in order to be executed again later. They are accessible only for their author.

After you proceed a search ("simple" or "advanced"), just click on the "Save" button, and pick up a name.

.. image:: ../_styles/static/images/usermanual/save_search.png
   :scale: 50%
   :align: center
   :alt: Save a search

You can find saved searches in the list:

.. image:: ../_styles/static/images/usermanual/search_list.png
   :scale: 50%
   :align: center
   :alt: Searches list

From this list, you will be able to remove or execute again searches, and also see a detail of used criteria. :ref:`Relative dates <relative_dates>` are shown in plain words, followed by the date they currently stand for.

.. versionchanged:: 1.3.1

A saved search can be edited from the list: you can rename it, and replace its criteria with the advanced search you are currently using on the members list.

When a saved search is executed, criteria referring to something that no longer exists, such as a removed group, status, contribution type, payment type or dynamic field, are ignored, and a message lists them. Check the search before using it, for example to send a mailing: without those criteria, it may select more members than expected.

Dates of saved searches are stored independently of the language, a search saved in one language can be executed in another one.
