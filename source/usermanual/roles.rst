.. _roles:

*****
Roles
*****

.. versionadded:: 2.0.0

What a user is allowed to do in Galette is described by **permissions**, such as *Display members*, *Create contributions* or *Send mailings*. Permissions are not given one by one to users: they are gathered in **roles**, and roles are given to members.

Some roles are given automatically, from members information: they reproduce the access levels of previous versions (members, group managers, staff members, administrators). You can change their permissions, and create your own roles, for a treasurer or a secretary for instance, to give to whom you choose, for all the groups or for one group only.

Roles are managed from **Configuration**, then **Roles**. This page requires the *Manage roles and their permissions* permission, which only administrators have by default.

System roles
============

Five roles are given from members information; they cannot be renamed, removed nor given by hand:

.. list-table::
   :header-rows: 1
   :widths: 20 40 20

   * - Role
     - Given to
     - Inherits from
   * - **Member**
     - any logged in member
     -
   * - **Up to date member**
     - members whose account is active and whose membership is up to date
     - Member
   * - **Group manager**
     - managers of a group, on the groups they manage only
     - Member
   * - **Staff member**
     - members with a staff status (President, Treasurer, Secretary...)
     - Member
   * - **Administrator**
     - members for whom the *administrator* checkbox has been checked
     - Staff member

A role **inherits** the permissions of its parent: an administrator gets every permission of staff members, and those of members. The page of a system role tells where it comes from, and lists the administrators, staff members or group managers who have it, each group manager once with all the groups they manage. **Member** and **Up to date member** are given to nearly every member: their page only tells how many have them.

On a new installation, system roles get what access levels allowed before:

* **Member** and **Up to date member**: no permission. Members still see and edit their own information, and see their own contributions and transactions, see :ref:`below <roles_own>`,
* **Group manager**: display the members and the groups they manage, export those members as CSV, print their cards, labels and attendance sheets, export their groups as PDF,
* **Staff member**: everything about members but *Create child members*, which no role has by default, contributions, transactions, groups, mailings and documents, references lists (statuses, titles, contributions and payment types), emails contents and PDF models, data exports, logs and system information,
* **Administrator**: in addition, grant administrator rights to members, settings, fields configuration, authentication restrictions, plugins and roles.

*Manage webhooks* is given to administrators only too: :ref:`webhooks <webhooks>` send members data out of Galette.

*Manage API applications, and the tokens of all members* is given to administrators only as well: it shows the :ref:`REST API <api>` tokens of every member, revokes them, and manages the :ref:`applications <api_applications>` members can give an access to. Each member manages their own tokens without any permission.

The same permission gives access to the :ref:`applications members sign in on <openid_connect_add>`: it is then named *Manage API applications, and the tokens of all members*.

When upgrading, they get what your former settings allowed, see :ref:`roles_upgrade`.

The **super administrator** is not a member, and has no role: it is always granted everything.

.. _roles_own:

What members own
----------------

Some permissions are always granted on what a member owns: their own information, contributions and transactions, and those of their children. They are flagged **Always on own** in the permissions lists. This cannot be changed: a member can always see their own card, even if the **Member** role has no permission at all. Printing their own membership card still depends on the **Allow members to print card ?** preference.

A parent who can only see their child, see :ref:`what parents can do <parents_rights>`, only gets on that child the permissions to display information, contributions and transactions.

*Invite another parent for their children* is the only permission the **Member** role grants by default: parents who can change the card of their child :ref:`invite another member <my_family>` to become a parent too. Switch it off in this role to leave it to those who manage members. Invitations are only offered when the :ref:`sending of emails <pref_email>` is enabled.

Roles list and edition
======================

The roles list displays each role, the role it inherits from, the number of permissions it grants (inherited ones are not counted) and how many members have it. System roles are flagged as such.

.. image:: ../_styles/static/images/usermanual/roles_list.png
   :scale: 50%
   :align: center
   :alt: Roles list

Type a name at the bottom of the list and use **Add** to create a role; you can choose the role it inherits from. A role can inherit from a system role or from another role you have created; a parent that would make the role inherit from itself is refused.

Editing a role displays its name, how many permissions it grants (inherited ones included), how many it inherits from its parent role, and how many members have it; the pencil icons rename the role and change its parent. Permissions are gathered by domain (members, contributions, transactions, groups, mailings, configuration...), each in a section telling how many of its permissions are granted; sections with granted permissions are open. Switch on the permissions the role grants, and **Save**. Permissions the role inherits from its parent are switched on and cannot be switched off here: change the parent role instead. For a system role, only its permissions can be changed.

.. image:: ../_styles/static/images/usermanual/role_edit.png
   :scale: 50%
   :align: center
   :alt: Role edition, permissions by domain

Plugins may add their own permissions, in a domain of their own. Permissions of a plugin you disable are kept, and come back when the plugin is enabled again.

When a new permission appears, from a plugin enabled later or from a newer version of Galette, system roles get it once, as their default permissions would. If you remove it from a role afterwards, it is not given back.

Giving a role
=============

Roles you have created are given from their edition page, in the **Members** block beside the permissions: choose a member, a group or **All groups**, and use **Give role**. The same role can be given to a member for several groups. The trash icon takes a role back. Roles can also be given when editing a member, see below.

.. image:: ../_styles/static/images/usermanual/role_members.png
   :scale: 50%
   :align: center
   :alt: Members a role has been given to

Changes apply at once: there is no need for the member to log in again.

Users who can manage roles see the roles of a member on their card: those computed from member information, with a cog icon, and those you have given, in blue. Each one links to the role page.

.. image:: ../_styles/static/images/usermanual/member_roles.png
   :scale: 50%
   :align: center
   :alt: Roles on a member card

When editing an existing member, the **Roles** block lists the same roles, and where computed ones come from. Those cannot be changed there: **Administrator** follows the *Galette Admin* field of the form. Choose one of the roles you have created, a group or **All groups**, and use **Add**; the cross takes a given role back, and **Cancel** keeps it. Changes are stored when the member is saved. The block is not displayed when creating a member: give roles once the member has been saved.

.. image:: ../_styles/static/images/usermanual/member_roles_edit.png
   :scale: 50%
   :align: center
   :alt: Roles when editing a member

.. _roles_groups:

Roles for one group
-------------------

A role given for one group grants its permissions on the members of that group only, as for group managers: on their information, their contributions and their transactions. The lists of members, contributions and transactions only display those members. Groups are not inherited: a role for a group does not cover its subgroups.

.. note::

   Some permissions do not apply to members: creating groups, browsing sent mailings, managing documents, settings, fields configuration, references lists, emails contents and PDF models, logs, system information, authentication restrictions, plugins and roles. They have no meaning on a group, and are **not granted** by a role given for one group; the role page flags them **Not on a group**. Give such permissions in roles you give for all groups.

   Managing :ref:`webhooks <webhooks>` does not apply to members either, and is not granted for one group.

   Managing the :ref:`API tokens <api_tokens>` of all members, and API applications, is not granted for one group either.

   Some others would reach beyond the group, and are not granted for one group either: granting administrator rights, sending reminders to late members, importing members and exporting data. The role page flags them the same way.

The lists also display the user and their children, as their own information is always reachable.

With *Manage members administrative information* for a group, the status of its members can be changed, but staff statuses (President, Treasurer, Secretary...) can only be given or taken back by a role given for all groups. When editing a member, the groups they manage can only be changed for the groups the role is given for.

A contribution of a group member may be part of a transaction of someone outside the group. Such a transaction is not displayed: the contribution stays attached to it when saved, and its amount cannot be changed.

Examples
========

A treasurer
   Create a *Treasurer* role with all the permissions of the **Contributions** and **Transactions** domains, and *Display members* so the members can be chosen in forms. Give this to the member in charge, onto all groups. They will not be able to edit members.

A secretary for a section
   Create a *Section secretary* role with *Display members*, *Edit members*, *Display groups* and *Send mailings*. Give it for the section group: the member can update the information of the section members and write to them, and nobody else.

Members who register their children
   Check *Create child members* in the **Member** role: every logged in member gets an **Add a child member** entry; created members are attached to them as children.

Group managers who update their members
   Check *Edit members* in the **Group manager** role: every group manager can then edit the members of the groups they manage.

.. _roles_upgrade:

Upgrading from 1.3
==================

Before 2.0, a few settings in the :ref:`rights tab of preferences <pref_rights>` gave group managers and members extra rights. When upgrading, each setting that was enabled is turned into permissions of the matching system role, then the setting is removed:

.. list-table::
   :header-rows: 1
   :widths: 40 20 40

   * - Former setting
     - Role
     - Permissions
   * - Can members create child members?
     - Member
     - Create child members
   * - Can group managers edit their groups?
     - Group manager
     - Edit groups
   * - Can group managers create members?
     - Group manager
     - Create members
   * - Can group managers edit members?
     - Group manager
     - Edit members
   * - Can group managers send mailings?
     - Group manager
     - Send mailings
   * - Can group managers do exports?
     - Group manager
     - Export members as CSV; print members cards, labels and attendance sheets; export groups as PDF
   * - Can group managers see contributions?
     - Group manager
     - Display contributions; attach contributions to transactions
   * - Can group managers create contributions?
     - Group manager
     - Create contributions; attach contributions to transactions
   * - Can group managers see transactions?
     - Group manager
     - Display transactions
   * - Can group managers create transactions?
     - Group manager
     - Create transactions

Nothing changes for users: everyone keeps what they were allowed to do. After the upgrade, open **Configuration**, then **Roles**, and check that **Group manager** and **Member** roles match what you expect.

A few differences with previous versions:

* staff members now see the **Configuration** menu, with the references lists and the emails and PDF models they could already reach,
* *Create members* and *Create child members* are two permissions: a member allowed to register their children no longer sees **Add a member**.

What roles do not cover
=======================

* which fields of member cards each level can see or change, still set in :ref:`fields configuration <fields_acls>`,
* documents visibility, set on each document,
* public pages, set in preferences,
* pages reserved to the super administrator, such as the advanced configuration,
* plugins that have not been updated yet: they keep working with access levels.
