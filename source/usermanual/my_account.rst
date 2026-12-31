.. _man_my_account:

**********
My account
**********

This page is written for the members of your association. It explains what a member can see and do once logged in to Galette. You can send them a link to it.

.. note::

   Some of what is described here depends on choices made by the association: a feature that is not displayed for you has probably been disabled in the :ref:`preferences <man_preferences>`.

Logging in
==========

Your association gives you a username and a password, often by email when your member card is created. On the login page, type either your **username** or your **email address**, then your password, and click on **Login**.

.. image:: ../_styles/static/images/usermanual/my_account_login.png
   :scale: 50%
   :align: center
   :alt: Galette login page

If your association allows it, a **Register** button at the top of the page lets people who are not members yet fill in a membership request themselves.

The language of the interface can be changed at any time from the list at the top right of the page.

.. _my_account_password:

Forgotten or new password
=========================

If you do not remember your password - or if it's not been set yet, click on **Lost your password?** under the login form. This link is only displayed when your association has configured the sending of emails.

.. image:: ../_styles/static/images/usermanual/my_account_password_lost.png
   :scale: 50%
   :align: center
   :alt: Password recovery page

Type your username or your email address, and click on **Recover password**. If an account matches, Galette will send an email to you.

The email you receive contains a link. Follow it, then type your new password twice and click on **Change my password**. The link only works once, and for 24 hours.

.. _my_account_choose_password:

Choosing a password
^^^^^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

While you type a new password, Galette tells how hard it is to guess, whether it is accepted, and what to do otherwise. The button with an eye shows what you are typing.

* Put together a few uncommon words that have nothing to do with each other: such a password is hard to guess, and easy to remember,
* avoid your name, your birth date, your town, and the name of your association,
* replacing letters - *@* for *a*, for example - or adding a year at the end does not help much,
* do not use the same password on another site.

.. note::

   No email received? Check your spam folder first. If your member card holds no email address, or an invalid one, no message can be sent: ask a staff member to fix your account information.

Your dashboard
==============

After logging in, you reach your dashboard. It gives a quick access to your information, your contributions and your transactions.

.. image:: ../_styles/static/images/usermanual/my_account_dashboard.png
   :scale: 50%
   :align: center
   :alt: Dashboard of a member

The same pages are listed in the **My Account** menu, on the left:

* **My contributions**,
* **My scheduled payments**,
* **My transactions**,
* **My information**.

**Two-factor authentication** is listed there as well. **Add a child member** may also be, when your :ref:`roles <roles>` allow it.

When your association offers the :ref:`REST API <api>`, **API tokens** lets other applications read your data on your behalf; see :ref:`tokens <api_tokens>`.

When your association lets you :ref:`sign in on other sites <openid_connect>` with your Galette account, **Connected applications** lists those you use, and lets you disconnect them.

When your association uses :ref:`maps <maps>`, **My localization** lets you set your position on the members map; see :ref:`members positions <maps_positions>`.

When you have children in Galette, or an invitation to become a parent, **My family** gathers them; see :ref:`my family <my_family>`.

.. _my_account_information:

My information
==============

**My information** displays your member card: your identity, your contact information, the groups you belong to, the state of your membership, ...

.. image:: ../_styles/static/images/usermanual/my_account_card.png
   :scale: 50%
   :align: center
   :alt: Member card, as seen by the member

The state of your membership is displayed under your picture:

* **X days remaining (ending on ...)**: your membership is up to date,
* **Last day!**: your membership ends today,
* **Late of X days (since ...)**: your membership has expired, it is time to renew it,
* **Never contributed**: no membership fee has been recorded for you yet,
* **Freed of dues**: you do not have to pay membership fees.

Changing your information
^^^^^^^^^^^^^^^^^^^^^^^^^

Click on **Modification** to change your information, then on **Save** at the bottom of the form. Your association decides which fields you can change: the others are read only, or not displayed at all.

To change your password, type the new one in **Password:** and again in **Password confirmation:**. Leave both fields empty to keep your current password.

See :ref:`choosing a password <my_account_choose_password>` for some advice.

Confirming your email address
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. versionadded:: 2.0.0

When your association has configured the sending of emails, a new email address has to be confirmed before it is used. Once you have saved your information, Galette sends a code to the new address: enter it in **Code:**, and click on **Confirm**. The code can be used for 30 minutes. Until then, your former address is still used.

.. image:: ../_styles/static/images/usermanual/my_account_email_code.png
   :scale: 50%
   :align: center
   :alt: Confirmation of a new email address with a code

Nothing received? Use **Send another code**, or **Cancel** to keep your former address. If you leave the page, your member card displays a link to enter the code.

You can also confirm the address you already use: click on **Confirm this address** next to it on your member card. Once confirmed, the card shows the date it was verified.

Other actions
^^^^^^^^^^^^^

The **⋮** button next to **Modification** opens more actions:

.. image:: ../_styles/static/images/usermanual/my_account_card_actions.png
   :scale: 50%
   :align: center
   :alt: Actions available on the member card

* **Generate Member Card**: download your member card as a PDF file. It is only available when your membership is up to date, and when your association allows members to print their card,
* **Adhesion form**: download your adhesion form as a PDF file, filled in with your information. It is only available when your association allows members to print their card,
* **View contributions**: the list of your contributions.

The small card icon next to your name downloads your contact information as a vCard file, that most address books can import.

My contributions
================

**My contributions** lists the membership fees and donations recorded for you. Each line shows the dates, the type, the amount and the payment type of the contribution.

.. image:: ../_styles/static/images/usermanual/my_account_contributions.png
   :scale: 50%
   :align: center
   :alt: List of the contributions of a member

**Export as PDF**, in the actions menu (**⋮**) of a contribution, downloads an invoice or a receipt, depending on its type.

The filters at the top of the list help to find a contribution: by date, by payment type or by contribution type. Click on **Filter** to apply them, and on **Clear filter** to come back to the whole list.

You cannot add or change a contribution yourself.

My transactions and scheduled payments
======================================

A transaction is a payment that covers several contributions; for example, a single check that pays both a membership fee and a donation. **My transactions** lists the transactions recorded for you.

**My scheduled payments** lists the payments that are planned for your contributions, when your association lets you pay in several times.

Both lists are read only, as for contributions.

Adding a child member
=====================

If your :ref:`roles <roles>` allow it (*Create child members* permission), **Add a child member** in the **My Account** menu lets you create the member card of a child, or of any person you are responsible for. That card is then attached to yours: you can see and change it, and see its contributions. See also :ref:`links between members <linkmembers>`.

A child can have several parents: its card lists them all. To attach another parent, ask the people who manage members in your association.

They also choose what each parent can do. If **(read only)** follows your name in the card of your child, you can see that card, and the contributions of your child, but you cannot change anything; see :ref:`what parents can do <parents_rights>`.

If your child has no email address, you receive the messages sent to them, as the other parents do: reminders, receipts, mailings... The other parents do not see your address or your email through the card of the child, unless they manage members.

You can also invite the other parent yourself, if you can change the card of your child: see :ref:`my family <my_family>`.

.. _my_family:

My family
=========

.. versionadded:: 2.0.0

**My family**, in the **My Account** menu and on the dashboard, is displayed when you have children in Galette, or when an invitation concerns you. It lists your children, with the state of their membership and what you can do on their card.

.. image:: ../_styles/static/images/usermanual/my_account_family.png
   :scale: 50%
   :align: center
   :alt: My family: an invitation received, the children, and an invitation sent

Inviting another parent
^^^^^^^^^^^^^^^^^^^^^^^

If you can change the card of your child, you can invite another member to become their parent too. The button beside the parents, in the card of the child, leads to the same form.

This is only offered when your association has configured the sending of emails, and depends on your :ref:`roles <roles>`.

* Choose the **Child**,
* enter the **Email address of the other parent**, exactly as it is on their member card,
* choose **Their rights**: whether they will be able to change the card, or only to see it; see :ref:`what parents can do <parents_rights>`,
* click on **Send the invitation**.

The other parent becomes one only once they have accepted. Until then, they do not see the card of the child.

Galette does not tell whether the address is the one of a member: the answer is the same in every case, and the invitation is listed under **Invitations waiting for an answer**. If nothing happens, check the address with the other parent. They must have an active member card of their own, not attached to a parent; if they have none, ask the people who manage members in your association.

An invitation expires after 30 days; **Cancel the invitation** takes it back before. To change what the other parent will be able to do, invite the same address again with other rights.

An invitation that has been refused leaves the list, and the same person cannot be invited again for this child for 30 days.

Five of your invitations can wait for the same child, and you can send ten of them in an hour.

Answering an invitation
^^^^^^^^^^^^^^^^^^^^^^^

When a parent invites you, you receive an email, and the invitation is displayed at the top of every page once you are logged in. It tells who invites you, for which child, and what you will be able to do.

.. image:: ../_styles/static/images/usermanual/my_account_family_invitation.png
   :scale: 50%
   :align: center
   :alt: Invitation to become a parent of a member

Click on **Accept** or on **Refuse**. To answer later, hide the invitation with the cross: it stays on **My family**.

An invitation is no longer valid when it has expired, when it has been cancelled, when your email address has changed, or when whoever sent it can no longer change the card of the child.

Two-factor authentication
=========================

You can protect your account with a code that changes every thirty seconds, in addition to your password. This is described in :ref:`two-factor authentication <man_2fa>`.
