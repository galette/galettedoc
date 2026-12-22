.. _pdf_models:

***********
PDF models
***********

PDF models are provided for several outputs: an invoice model, a receipt model and a membership form model are currently available. All of them inherit from a `Main` model.

.. image:: ../_styles/static/images/usermanual/pdf_models.png
   :scale: 50%
   :align: center
   :alt: PDF models management

Models inheritance
==================

The `Main` model defines three distinct parts:

* header,
* footer,
* CSS styles.

Each model which inherits from `Main` will automatically obtain same header and footer except if the new model redefines them, in which case only specific values will be applied.

For CSS properties it is a bit different: `Main` model properties will always be applied, and specific model properties will be appended (just like real CSS stylesheets).

Generalities
============

In addition of header, footer and CSS styles, a model defines a title, a sub title and a body.

Each of those fields can take some replacement values, refer to the inline help from the user interface to get details. They also can contain internationalized texts like `_T("My text")` that rely on Galette standard translation capacities.

``{ASSO_LOGO}`` inserts the logo of the association, and ``{ASSO_PRINT_LOGO}`` the logo for printing set in the **Cards** tab of the preferences, which is often better suited to paper.

.. versionadded:: 2.0.0

``{CONTRIB_AMOUNT_CURRENCY}`` inserts the amount of the contribution with the :ref:`currency <pref_currency>`, in the format of the language of the document; ``{CONTRIB_AMOUNT}`` stays a bare number. The default invoice and receipt use it, but models from a previous version are kept as they are on update: replace ``{CONTRIB_AMOUNT}`` in yours if you want the currency to be displayed. It can be used in :ref:`emails contents <emails_contents>` as well.

Links to download :ref:`documents <documents>` can be inserted as well; see :ref:`links in emails and PDF <documents_replacements>`.

Models rely on HTML and CSS styles, but keep in mind we are building a PDF file, and not displaying a page in a recent browser; there are many limitations.

.. versionchanged:: 2.0.0

   PDF files are generated with another library. Default models use standard HTML; models from a previous version are kept as they are on update. Check they still render as expected, or start again from the defaults with **Reinitialize PDF models** from the :ref:`administration tools <admintools>` - this drops the changes made to every model.

Some limitations to keep in mind:

* text is written with one font only, DejaVu Sans,
* pictures stored on the server cannot be used from a model: insert the logo with ``{ASSO_LOGO}`` or ``{ASSO_PRINT_LOGO}``, and any other picture as a ``data:`` URI,
* a ``hr`` element styled with a ``border`` hides everything that follows it,
* widths given to ``th`` cells of a ``<thead>`` are ignored: set them with a ``<colgroup>`` instead,
* ``max-width`` and ``max-height`` are ignored on pictures,
* tables are not mirrored in right-to-left languages.

Invoices and receipts
=====================

Invoice and receipt models are the same, except for their titles.

.. image:: ../_styles/static/images/usermanual/pdf_model_invoice.png
   :scale: 50%
   :align: center
   :alt: Invoice PDF model

As you can see in the above screenshot, invoice model does not define any header, footer or CSS styles, the ones from the `Main` model are used.

Adhesion form
=============

It is a model that can be used to print a membership form. It can be empty (to print some of them for any event for example) or filled with one member information.
