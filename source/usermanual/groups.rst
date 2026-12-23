.. _man_groups:

******
Groups
******

Groups gather members who share something: the board, a team, a section of your association, the people taking part in a project... A member can belong to as many groups as needed, and groups can be nested: a "Juniors" group can be placed under a "Football" group, for example.

Each group can also have **managers**. A manager is a member who looks after the members of the group; what a manager is allowed to do is decided by the association, see :ref:`roles <roles>`.

Other roles can be given for one group as well: their permissions then apply to the members of that group only, see :ref:`roles for one group <roles_groups>`.

Groups are managed from **Management**, then **Groups**.

Groups list
===========

The list displays all groups, the subgroups being placed under their parent group.

.. image:: ../_styles/static/images/usermanual/groups_list.png
   :scale: 50%
   :align: center
   :alt: Groups list

For each group, the list gives its number of members and its managers; groups without any manager are pointed out. Members of subgroups are not counted in their parent group.

* click on the name of a group to see and change it,
* the search field finds a group by its name, or by the name of one of its managers,
* the arrow before a group folds or unfolds its subgroups, **Fold all** and **Unfold all** do it for the whole list; your browser remembers it,
* **All groups PDF** exports all groups and their members in a single PDF file,
* **New group** creates a group: type its name, choose its parent group if needed, and click on **Create**.

The menu at the end of each line exports the group as PDF, edits it, moves it, adds a subgroup to it, or deletes it. What it offers depends on your :ref:`roles <roles>`.

Moving a group
--------------

To change the organisation of your groups, choose **Move to...** in the menu of a group, pick its new parent, and click on **Move**. The group moves along with its subgroups. **None (top level)** detaches it from its parent.

.. image:: ../_styles/static/images/usermanual/groups_move.png
   :scale: 50%
   :align: center
   :alt: Moving a group

The move is stored right away; the message displayed above the list offers to **Undo** it.

.. versionchanged:: 2.0.0
   Groups are moved from their menu, instead of being dragged in the list. The number of members, the managers, the search and the folding of subgroups have been added.

Editing a group
===============

Click on the name of a group in the list to see and change it.

.. image:: ../_styles/static/images/usermanual/groups_edit.png
   :scale: 50%
   :align: center
   :alt: Editing a group

* **Information**: the name of the group, and its **Parent group** if it is a subgroup,
* **Members - Managers**: one line per person attached to the group, with their role.

There are three roles:

* **Member**: is part of the group,
* **Manager**: looks after the group, without being counted among its members,
* **Both**: looks after the group, and is part of it.

A manager has no right on the subgroups.

To change who belongs to the group:

* to add one or several persons, search for them in **Add persons to the group** and check them; you can search again, checked persons are kept. Then choose their role, and click on **Add**,
* to change the role of someone already listed, choose another role on their line,
* to remove someone from the group, click on the cross at the end of their line. Click on **Cancel** to keep them after all.

Changed lines are labelled (*added*, *changed*, *will be removed*), and a message reminds you that nothing is stored yet: click on **Save** to keep your changes.

Changing the members and managers from this page depends on :ref:`roles <roles>`: changing the members requires *Edit groups* on the group and *Display members* for all groups; changing the managers also requires *Manage members administrative information* on the group. By default, only administrators and staff members have them.

.. versionchanged:: 1.3.1
   Members and managers are listed in a single table, instead of being selected in a separate window. Groups of a member card work the same way.

.. versionchanged:: 2.0.0
   Several persons can be added at once, and a single choice sets their role.

Groups can also be changed from a member card: the **Groups** part of the member form lists the groups the member belongs to and the groups they manage, with two switches: **Member of group** and **Group manager**. Pick a group in **Add to group** and click on **Add** to attach the member to another group.

.. image:: ../_styles/static/images/usermanual/member_groups.png
   :scale: 50%
   :align: center
   :alt: Groups of a member

Several members at once
=======================

To add several members to a group, or to remove them from it, in one go:

#. go to **Members**, then **List of members**, and select the members with the checkboxes,
#. choose **Mass change** in the **For the selection:** menu, above the list,
#. in the **Groups:** part, pick a group in **Add to group** or in **Remove from group**,
#. check the summary, and confirm.

See :ref:`mass changes <mass_changes>` for the other information that can be changed this way.

Deleting a group
================

Choose **Delete** in the menu of the group, and confirm. A group that still has members or subgroups cannot be deleted as is: check **Cascade delete** in the confirmation window to delete the group along with its subgroups. Members are never deleted; they are only removed from the group.

Groups and searches
===================

The members list can be filtered on a group, and the :ref:`advanced search <advsearch>` can find members belonging to several groups at once.
