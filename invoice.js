/**
 * Generate Invoice for Jobs that have just been Fulfilled
 * @description Automated Job Invoicing after Item Fulfillment event
 * @module CLV/userevent/job/invoice
 * @NApiVersion 2.0
 * @NScriptType UserEventScript
 * @NAmdConfig /SuiteScripts/cloverfield/config.json
 * @author Miquel Brazil <miquel@leprechaunpromotions.com>
 */

/**
 * @typedef {Object} Context
 * @property {string} type
 * @property {Record} newRecord
 * @property {Record} oldRecord
 */

define([
  'N/record',
  'N/log',
  'N/https',
  'N/runtime',
  'N/search',
  'N/email',
  'N/render',
  'N/format',
  'CLV/services/runscope',
  'CLV/helpers/email',
  'N/encode',
] /**
 * @param {record} record
 * @param {log} log
 * @param {https} https
 * @param {runtime} env
 * @param {search} search
 * @param {email} email
 * @param {render} render
 * @param {format} format
 * @param {module:CLV/services/runscope} clvServiceRunscope
 * @param {module:CLV/helpers/email} clvEmail
 */, function (
  record,
  log,
  https,
  env,
  search,
  email,
  render,
  format,
  clvServiceRunscope,
  clvEmail,
  encode
) {
  var data = {
    fields: {},
    records: {},
    config: {},
  };

  var runscope = {
    trigger: function () {
      https.post({
        url: 'https://api.runscope.com/radar/83064709-3d04-4199-b665-c2f79aa798d1/trigger?runscope_environment=6c85bf74-27ab-4e4b-89a2-a76b7ffe7b31',
      });
    },
    submit: function (data) {
      https.post({
        url: 'https://api.runscope.com/radar/inbound/c4b44064-93ea-4e4b-a64a-2fa268c65eb4',
        body: JSON.stringify(data),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json; charset=utf-8',
        },
      });
    },
  };

  //rs = clvServiceRunscope.init({});

  //data.config.runscope = rs.trigger();

  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  /**
   * Generate and send Invoice
   * @param {Record} itemFulfillment
   * @return {boolean}
   * @private
   */
  function _generateInvoice(itemFulfillment) {
    // Get the Sales Order ID
    var salesOrderId = itemFulfillment.getValue({ fieldId: 'createdfrom' });
    var entity = itemFulfillment.getValue({ fieldId: 'entity' });

    // Transform Sales Order to Invoice
    var invoice = record.transform({
      fromType: record.Type.SALES_ORDER,
      fromId: salesOrderId,
      toType: record.Type.INVOICE,
      isDynamic: true,
    });

    // Start Get the customer object

    var customer = record.load({
      type: record.Type.CUSTOMER,
      id: entity,
      isDynamic: true
    });

    var guid = customer.getValue({ fieldId: 'custentity_paystand_guid' });



    log.debug({
      title: 'Test customer Guid',
      details: JSON.stringify(guid)
    });
    // End Get the customer object

    invoice.setValue({ fieldId: 'message', value: null });

    var invoiceID = invoice.save();

    // STEP 1: Load the invoice record and capture ALL fields in JSON
    invoice = record.load({
      type: record.Type.INVOICE,
      id: invoiceID,
      isDynamic: true
    });

    // Create a comprehensive object with all invoice data
    var invoiceData = {
      internalid: invoiceID,
      tranid: invoice.getValue({ fieldId: 'tranid' }),
      allFields: {}
    };

    // Get ALL fields from the invoice and their values
    try {
      var allFields = invoice.getFields();
      log.debug({
        title: 'Total fields on invoice',
        details: 'Found ' + allFields.length + ' fields'
      });

      for (var i = 0; i < allFields.length; i++) {
        var fieldName = allFields[i];
        try {
          var fieldValue = invoice.getValue({ fieldId: fieldName });
          invoiceData.allFields[fieldName] = fieldValue;
        } catch (e) {
          invoiceData.allFields[fieldName] = 'ERROR: ' + e.message;
        }
      }

      // Log the complete invoice data as JSON
      log.debug({
        title: 'COMPLETE INVOICE DATA - ALL FIELDS',
        details: JSON.stringify(invoiceData, null, 2)
      });


    } catch (e) {
      log.error({
        title: 'Error capturing all invoice fields',
        details: e.message
      });
    }

    data.records.invoice = invoice;
    data.records.invoiceCompleteData = invoiceData;

    // Now proceed with getting the specific Paystand GUID field
    var custbody_paystand_guid = invoice.getValue({ fieldId: 'id' });


    /** collect reference numbers */
    var ref = {
      invoice: invoice.getValue({ fieldId: 'tranid' }),
      order: invoice.getValue({ fieldId: 'otherrefnum' }),
      job: search.lookupFields({
        type: invoice.type,
        id: invoice.id,
        columns: ['createdfrom.tranid'],
      })['createdfrom.tranid'],
      balance: format.format({
        value: invoice.getValue({ fieldId: 'amountremaining' }),
        type: format.Type.CURRENCY,
      }),
      dateDue: format.format({
        value: invoice.getValue({ fieldId: 'duedate' }),
        type: format.Type.DATE,
      }),
    };
    data.fields.refs = ref;

    var invoicePDF = render.transaction({
      entityId: parseInt(invoice.id),
      printMode: render.PrintMode.PDF,
      formId: parseInt(invoice.getValue({ fieldId: 'customform' })),
    });

    var fileNameElements = invoicePDF.name.split('.');

    if (fileNameElements[0].indexOf('INV') !== -1) {
      invoicePDF.name =
        fileNameElements[0] +
        '_' +
        new Date().getTime() +
        '.' +
        fileNameElements[1];
    } else if (fileNameElements.length === 4) {
      invoicePDF.name =
        fileNameElements[0] +
        fileNameElements[1] +
        fileNameElements[2] +
        '_' +
        new Date().getTime() +
        '.' +
        fileNameElements[3];
    }

    data.records.invoicePDF = invoicePDF;
    data.fields.recipients = _getRecipients(invoice);

    // Get Paystand fields from the complete invoice data
    var template_domain = invoiceData.allFields.custbody_ps_template_domain || 'co';
    var publishable_key = invoiceData.allFields.custbody_ps_publishable_key;
    // var custbody_ps_branding = invoiceData.allFields.custbody_ps_branding;
    var custbody_ps_branding = customer.getValue({ fieldId: 'custentity_ps_branding' });

    log.debug({
      title: 'Paystand Fields for URL',
      details: JSON.stringify({
        guid: custbody_paystand_guid,
        template_domain: template_domain,
        publishable_key: publishable_key,
        branding: custbody_ps_branding
      }, null, 2)
    });

    var subject = [
      'Leprechaun Promotions LLC:',
      'Invoice #' + ref.invoice,
      'for your Order ' + ref.order,
      '(Job ' + ref.job + ')',
    ].join(' ');

    // Build the exact Paystand URL
    var paystandUrl = 'https://checkout.paystand.' + template_domain + '/v4/?' +
      'publishableKey=' + (publishable_key || '') +
      '&viewCheckout=portal-medium' +
      '&module=ns_openInvoices' +
      '&extInvoiceId=' + guid +
      '&drawerType=open' +
      '&feesIncentivesUrlKey=three';

    log.debug({
      title: 'Generated Paystand URL',
      details: paystandUrl
    });

    // Build payment link
    // Build payment link
    var paymentLink = '<table class="button success radius float-center" style="margin: 0 0 16px 0; border-collapse: collapse; border-spacing: 0; float: none; padding: 0; text-align: center; vertical-align: top; width: auto;">' +
      '<tbody>' +
      '<tr>' +
      '<td style="-moz-hyphens: auto; -webkit-hyphens: auto; margin: 0; background: #3adb76; border: 0 solid #3adb76; border-collapse: collapse!important; border-radius: 3px; color: #fefefe; font-family: Helvetica,Arial,sans-serif; font-size: 16px; font-weight: 400; hyphens: auto; line-height: 1.3; padding: 0; text-align: left; vertical-align: top; word-wrap: break-word;">' +
      '<a ' +
      'style="margin: 0; border: 0 solid #3adb76; border-radius: 3px; color: #fefefe; display: inline-block; font-family: Helvetica,Arial,sans-serif; font-size: 16px; font-weight: bold; line-height: 1.3; padding: 8px 16px; text-align: left; text-decoration: none;" ' +
      'href="' + paystandUrl + '"' +
      '>' +
      'Pay Now!' +
      '</a>' +
      '</td>' +
      '</tr>' +
      '</tbody>' +
      '</table>';

    // Add note if we generated the GUID
    var guidNote = '';
    if (custbody_paystand_guid.indexOf('inv_') === 0) {
      guidNote = '<p style="color: #ff6b00; font-weight: bold;">Note: If you experience any issues with the payment link, please contact our billing department directly.</p>';
    }

    email.send({
      author: _getSender(),
      recipients: _getRecipients(invoice),
      replyTo: 'billing@leprechaunpromotions.com',
      subject: subject,
      body: [
        '<p>Thank you for your business — we truly appreciate your partnership.</p>',
        '<p>Please find your invoice attached:</p>',
        '<ul>',
        '<li><strong>Invoice:</strong> ' + ref.invoice + '</li>',
        '<li><strong>Order:</strong> ' + ref.order + ' (Job ' + ref.job + ')</li>',
        '<li><strong>Balance Due:</strong> $' + ref.balance + '</li>',
        '<li><strong>Due Date:</strong> ' + ref.dateDue + '</li>',
        '</ul>',
        '<p>You can remit payment at your convenience using the secure link below:</p>',
        guidNote,
        paymentLink,
        '<p>Tracking information is included in the invoice attachment for your reference.</p>',
        '<p>If you have any questions or need anything at all, we are here to help.</p>',
        '<p>Sincerely,<br />',
        'The Leprechaun Promotions Billing Team<br />',
        'Leprechaun Promotions, LLC<br />',
        '<a href="mailto:billing@leprechaunpromotions.com?subject=RE: ' + subject + '">billing@leprechaunpromotions.com</a><br />',
        '<a href="https://www.leprechaunpromo.com">www.leprechaunpromo.com</a></p>',
      ].join('\n'),
      attachments: [invoicePDF],
      relatedRecords: {
        transactionId: parseInt(invoice.id),
        entityId: parseInt(invoice.getValue({ fieldId: 'entity' })),
      },
    });

    log.debug({
      title: 'Invoice Process Complete',
      details: 'Invoice ' + ref.invoice + ' generated and emailed'
    });

    return true;
  }

  function _getSender() {
    var sender = null;

    if (env.envType === env.EnvType.SANDBOX) {
      sender = 9539;
    } else if (env.envType === env.EnvType.PRODUCTION) {
      sender = 9539;
    } else {
      sender = env.getCurrentUser().id;
    }

    log.debug({
      title: 'ENVIRONMENT',
      details:  env.EnvType.SANDBOX,
    });

    log.debug({
      title: 'Action',
      details: 'Generating Invoice',
    });

    return sender;
  }

  /**
   *
   * @param {Record} invoice
   * @return {*}
   * @private
   */
  function _getRecipients(invoice) {
    var recipient = null;

    var entityEmail = search.lookupFields({
      type: invoice.type,
      id: invoice.id,
      columns: ['customer.email', 'customer.altemail'],
    });


    var custbody_paystand_guid = search.lookupFields({
      type: invoice.type,
      id: invoice.id,
      columns: ['custbody_paystand_guid',],
    })['custbody_paystand_guid'];



    // custbody_paystand_guid

    var jobEmail = invoice.getValue({ fieldId: 'custbody_lp_email_approval' });
    var defaultEmail = 'lpflow@leprechaunpromotions.com';

    data.fields.recipients = {
      entity: entityEmail,
      job: jobEmail,
      default: defaultEmail,
    };

    if (entityEmail['customer.email']) {
      recipient = parseInt(invoice.getValue({ fieldId: 'entity' }));
      log.debug({
        title: 'customer.email',
        details: recipient,
      });
    } else if (entityEmail['customer.altemail']) {
      recipient = entityEmail['customer.altemail'];
      log.debug({
        title: 'customer.altemail',
        details: recipient,
      });
    } else if (jobEmail) {
      recipient = jobEmail;
      log.debug({
        title: 'Job Email',
        details: recipient,
      });
    } else {
      recipient = defaultEmail;
      log.debug({
        title: 'defaultEmail',
        details: recipient,
      });
    }

    return recipient;
  }

  /**
   * Verify if Item Fulfillment record was created from a Sales Order
   * @param {Record} itemFulfillment {@link module:N/record~Record}
   * @return {(boolean|string)} false if not created from Sales Order or ID of the Sales Order it's created from
   */
  function _isFromSalesOrder(itemFulfillment) {
    var id = false;
    var source = itemFulfillment.getValue({ fieldId: 'createdfrom' });

    if (source) {
      var type = search.lookupFields({
        type: search.Type.TRANSACTION,
        id: source,
        columns: ['recordtype'],
      })['recordtype'];

      if (type === record.Type.SALES_ORDER) {
        log.debug({
          title: 'Event Note',
          details:
            'Item Fulfillment was processed from a Sales Order with ID #' +
            source,
        });

        id = source;
      }
    }

    return id;
  }

  function sendShippingEmail(context) {
    log.debug('JEREMY NEW RECORD', context.newRecord.type);
    if (context.newRecord.type === 'itemfulfillment') {
      var orderId = context.newRecord.getValue({ fieldId: 'orderid' });

      var salesOrder = record.load({
        type: record.Type.SALES_ORDER,
        id: orderId,
      });

      var data_to_send = JSON.stringify(salesOrder);
      log.debug({ title: 'DATA TO SEND', details: data_to_send });

      var response = https.post({
        url: 'https://lpflow.leprechaunpromotions.com/shipping',
        body: data_to_send,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json; charset=utf-8',
        },
      });

      log.debug({
        title: 'HTTP RESPONSE',
        details: response,
      });
    }
  }

  /**
   * Check if Item Fulfillment is in the Shipping stage
   * @param {Context} context
   * @return {boolean}
   * @private
   */
  function _isInShippingStage(context) {
    var state = {
      shipping: false,
    };

    log.debug({
      title: 'Jeremy Test Context',
      details: JSON.stringify(context.newRecord),
    });

    if (env.isFeatureInEffect({ feature: 'PICKPACKSHIP' })) {
      state.currentStage = context.newRecord.getValue({
        fieldId: 'shipstatus',
      });
      state.previousStage = context.newRecord.getValue({
        fieldId: 'originalshipstatus',
      });
      state.shippingStage = context.newRecord.getValue({
        fieldId: 'defaultshipstage',
      });

      log.debug({
        title: 'Fulfillment Method',
        details: 'System is using the Pick, Pack & Ship fulfillment process.',
      });

      data.fields.state = state;

      if (
        state.currentStage !== state.previousStage &&
        state.currentStage === state.shippingStage
      ) {
        state.shipping = true;
      }
    } else if (context.type === context.UserEventType.CREATE) {
      log.debug({
        title: 'Fulfillment Method',
        details: 'System is using the Standard Item Fulfillment process.',
      });

      log.debug({
        title: 'Shipping State',
        details: state,
      });

      state.shipping = true;
    }

    return state.shipping;
  }

  /**
   * Check if Job can be automatically invoiced
   * Criteria:    Job must have NET Terms (sourced from associated Customer/Entity
   *              Job Type must be Standard
   * Implements the Joined Field method for accessing the Sales Order fields. This contrasts from the method
   * used in the _isFromSalesOrder() function which loads the associated fields from the Sales Order record by
   * targeting the Sales Order via the createdFrom field on the Item Fulfillment record.
   * @param {Record} itemFulfillment
   * @private
   */
  function _isInvoiceable(itemFulfillment) {
    var status = false;
    var source = itemFulfillment.getValue({ fieldId: 'createdfrom' });

    if (source) {
      var job = search.lookupFields({
        type: itemFulfillment.type,
        id: itemFulfillment.id,
        columns: [
          'appliedtotransaction.custbody_clv_202001080832',
          'appliedtotransaction.terms',
          'appliedtotransaction.otherrefnum',
        ],
      });

      log.debug({
        title: 'Applied to Transaction Inspection',
        details: job,
      });

      data.records.job = {
        columns: job,
      };

      if (
        _isJobTypeStandard(
          job['appliedtotransaction.custbody_clv_202001080832'],
          job['appliedtotransaction.otherrefnum']
        ) &&
        _isJobTermsNet(job['appliedtotransaction.terms'])
      ) {
        status = true;
      }
    }

    return status;
  }

  /**
   * Check if associated Job is Type:Standard
   * This method will temporarily check to ensure the Job is not a Reproduction Job by inspecting the Order Number
   * @param {Object} type
   * @param {string} type.text
   * @param {string} type.value
   * @param {string} orderNumber
   * @return {boolean}
   * @private
   * @todo refactor parameters for destructuring
   */
  function _isJobTypeStandard(type, orderNumber) {
    var status = false;

    log.debug({
      title: 'Job Type Inspection',
      details: type,
    });

    log.debug({
      title: 'Order Number Inspection',
      details: orderNumber,
    });

    if (!orderNumber.toUpperCase().includes('REDO')) {
      /** @todo remove assumption that type has returned an array */
      if (
        typeof type[0] !== 'undefined' &&
        type[0].hasOwnProperty('text') &&
        type[0].text &&
        type[0].text.toUpperCase() === 'STANDARD'
      ) {
        status = true;

        log.debug({
          title: 'Job Type Test',
          details: 'Job Type IS Standard.',
        });
      } else {
        log.debug({
          title: 'Job Type Test',
          details: 'Job Type IS NOT Standard.',
        });
      }
    } else {
      log.debug({
        title: 'Temporary Reproduction Job Check',
        details:
          "Job's Order Number contains the REDO keyword. It is not eligible for automated invoicing.",
      });
    }
    return status;
  }

  /**
   * Check if associated Job is Terms:NET
   * @param {Object} terms
   * @param {string} terms.text
   * @param {string} terms.value
   * @return {boolean}
   * @private
   */
  function _isJobTermsNet(terms) {
    var status = false;

    log.debug({
      title: 'Job Terms Inspection',
      details: terms,
    });

    if (
      typeof terms[0] !== 'undefined' &&
      terms[0].hasOwnProperty('text') &&
      terms[0].text &&
      terms[0].text.toUpperCase().includes('NET')
    ) {
      status = true;

      log.debug({
        title: 'Job Terms Test',
        details: 'Job Terms ARE NET.',
      });
    } else {
      log.debug({
        title: 'Job Terms Test',
        details: 'Job Terms ARE NOT NET.',
      });
    }

    return status;
  }

  /*
   * sendShippingConfirmationEmail
   * */

  function deleteItem(context) {
    log.debug({
      title: 'Available Stock Levels',
      details: JSON.stringify(context),
    });
    if (context.type === 'delete') {
      var data_to_send = JSON.stringify(context.newRecord);
      var response = https.post({
        url: 'https://lpflow.leprechaunpromotions.com/delete_fulfillment',
        body: data_to_send,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json; charset=utf-8',
        },
      });
      log.debug({
        title: 'delete Item context',
        details: data_to_send,
      });
    }
  }

  function getQuinnsAuthToken(url, clientId, clientSecret,referer) {
    try {
      var headers = {
        Authorization: 'Basic ' + encodeBase64(clientId + ':' + clientSecret),
        Accept: '*/*',
        'Content-Type': 'application/x-www-form-urlencoded',
        'x-app-id': 'quinns-cups',
        referer: referer,
      };

      // Make the GET request to get the token
      var response = https.get({
        url: url + '/oauth/access/token',
        headers: headers,
      });

      // Check if response is successful
      if (response.code === 200) {
        return response.body; // Return the access token
      } else {
        log.error({
          title: 'Failed to get OAuth token',
          details:
            'Response Code: ' +
            response.code +
            ' | Response Body: ' +
            response.body,
        });
        return null;
      }
    } catch (error) {
      log.error({
        title: 'Error getting OAuth token',
        details: error.message,
      });
      return null;
    }
  }

  function encodeBase64(str) {
    return encode.convert({
      string: str,
      inputEncoding: encode.Encoding.UTF_8,
      outputEncoding: encode.Encoding.BASE_64,
    });
  }

  // Function to mark the order as fulfilled in the external service
  function markOrderAsFulfilled(context) {
    try {
      // Retrieve the Sales Order ID from the context (if created from a Sales Order)
      var orderId = context.newRecord.getValue({ fieldId: 'createdfrom' });

      if (!orderId) {
        log.error({
          title: 'Sales Order ID Not Found',
          details: 'The fulfillment record is not linked to a sales order.',
        });
        return;
      }

      // Load the Sales Order record
      var salesOrder = record.load({
        type: record.Type.SALES_ORDER, // Load the Sales Order
        id: orderId,
      });

      // Get key details
      var poNumber = salesOrder.getValue({ fieldId: 'otherrefnum' });
      var jobNumber = salesOrder.getValue({ fieldId: 'tranid' });

      var payload = {
        poNumber: poNumber,
        jobNumber: jobNumber,
        items: [],
      };

      // Extract items
      var itemCount = salesOrder.getLineCount({ sublistId: 'item' });

      // Loop through each item in the Sales Order
      for (var i = 0; i < itemCount; i++) {
        // Retrieve the item ID for each line item in the Sales Order
        var itemId = salesOrder.getSublistValue({
          sublistId: 'item',
          fieldId: 'item',
          line: i,
        });

        // Load the item record to access its inventory details
        var itemRecord = record.load({
          type: record.Type.INVENTORY_ITEM, // Assuming it's an Inventory Item
          id: itemId,
        });

        // Access the locations sublist to retrieve quantities at each location
        var locationCount = itemRecord.getLineCount({ sublistId: 'locations' });

        var quantityOnHand;
        var quantityAvailable;
        var quantityCommitted;
        var quantityOnOrder;
        var quantityBackOrdered;

        for (var j = 0; j < locationCount; j++) {
          var locationName = itemRecord.getSublistText({
            sublistId: 'locations',
            fieldId: 'location_display',
            line: j,
          });

          quantityOnHand = itemRecord.getSublistValue({
            sublistId: 'locations',
            fieldId: 'quantityonhand',
            line: j,
          });

          quantityAvailable = itemRecord.getSublistValue({
            sublistId: 'locations',
            fieldId: 'quantityavailable',
            line: j,
          });

          quantityCommitted = itemRecord.getSublistValue({
            sublistId: 'locations',
            fieldId: 'quantitycommitted',
            line: j,
          });

          quantityOnOrder = itemRecord.getSublistValue({
            sublistId: 'locations',
            fieldId: 'quantityonorder',
            line: j,
          });

          quantityBackOrdered = itemRecord.getSublistValue({
            sublistId: 'locations',
            fieldId: 'quantitybackordered',
            line: j,
          });

          // Log or process each item's quantities for each location
          log.debug({
            title:
              'Location Quantities for Item ' + itemId + ' at ' + locationName,
            details: {
              quantityOnHand: quantityOnHand,
              quantityAvailable: quantityAvailable,
              quantityCommitted: quantityCommitted,
              quantityOnOrder: quantityOnOrder,
              quantityBackOrdered: quantityBackOrdered,
            },
          });
        }

        payload.items.push({
          itemId: itemId,
          quantityOnHand: quantityOnHand,
          quantityAvailable: quantityAvailable,
          quantityCommitted: quantityCommitted,
          quantityOnOrder: quantityOnOrder,
          quantityBackOrdered: quantityBackOrdered,
        });
      }

      // After all items are processed, mark the order as fulfilled with the list of item IDs
      // Log the payload before making the API call
      log.debug({
        title: 'Mark Order As Fulfilled - Payload',
        details: JSON.stringify(payload), // Log the request body as a JSON string
      });

      // Determine API URL

      var baseUrl = "https://api.quinnscups.com/quinns-cups";
      var clientId = "26741f7e-8b80-46bf-be65-619041d72639";
      var clientSecret ="52135a85127ffc62d264aeb838eae3bc0d5099e03faa8d73a169379ea7e1d6e4";
      var referer = "https://www.quinnscups.com";


      // Obtain the auth token
      var authToken = getQuinnsAuthToken(baseUrl, clientId, clientSecret,referer);

      // Send a request to mark the order as fulfilled
      var response = https.post({
        url: baseUrl + '/orders/fulfill',
        body: JSON.stringify(payload),
        headers: {
          Authorization: 'Bearer ' + authToken,
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'x-app-id': 'quinns-cups',
          referer: referer,
        },
      });

      // Log the response from the API
      log.debug({
        title: 'Order Fulfillment Response for PO Number ' + poNumber,
        details: response,
      });

      // Log the response
      if (response.code !== 200) {
        log.error({
          title: 'Order Fulfillment Failed for PO Number ' + poNumber,
          details: 'Response: ' + response.body,
        });
      } else {
        log.debug({
          title: 'Order Fulfilled Successfully for PO Number ' + poNumber,
          details: 'Response: ' + response.body,
        });
      }
    } catch (error) {
      // Log any errors encountered during the order fulfillment process
      log.error({
        title: 'Error in markOrderAsFulfilled',
        details: error.message || error.toString(),
      });
    }
  }

  /**
   * Invoice Job
   * @param {Context} context
   */
  function invoice(context) {
    var itemFulfillment = context.newRecord;
    markOrderAsFulfilled(context);
    runscope.trigger();

    data.context = context;
    data.config.pickpackship = env.isFeatureInEffect({
      feature: 'PICKPACKSHIP',
    });

    if (_isInShippingStage(context)) {
      var source = _isFromSalesOrder(itemFulfillment);
      data.fields.source = source;

      sendShippingEmail(context);
      if (source && _isInvoiceable(itemFulfillment)) {
        log.debug({
          title: 'Validation Event',
          details:
            'Record has passed all validation to proceed with Automated Invoicing.',
        });

        var status = _generateInvoice(itemFulfillment);
        log.debug({
          title: 'AFTER EMAIL',
          details: status,
        });
      } else {
        log.debug({
          title: 'Validation Event',
          details:
            'Record has failed one or more validations. Automated Invoicing will not proceed.',
        });
      }
    } else {
      log.debug({
        title: 'Shipping State',
        details:
          'This Job has not been Shipped yet. No Invoice will be generated.',
      });
    }

    runscope.submit(data);
  }

  if (!String.prototype.includes) {
    Object.defineProperty(String.prototype, 'includes', {
      value: function (search, start) {
        if (typeof start !== 'number') {
          start = 0;
        }

        if (start + search.length > this.length) {
          return false;
        } else {
          return this.indexOf(search, start) !== -1;
        }
      },
    });
  }

  return {
    afterSubmit: invoice,
    beforeSubmit: deleteItem,
  };
});
