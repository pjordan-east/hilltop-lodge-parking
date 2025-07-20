import nodemailer from "nodemailer";

const isProd = process.env.NODE_ENV === "production";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT, 10),
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendConfirmationEmail = async ({
  to,
  bookingId,
  session,
  booking,
  formattedArrDate,
  formattedArrDateMini,
  formattedRetDate,
  formattedRetDateMini,
  formattedArrTime,
  formattedRetTime,
  discountCode,
  amount,
  totalBeforeDiscount,
  discountAmount,
}) => {
  let discountHtml = ``;
  let flightDetailsMessage = ``;

  if (discountCode) {
    if (booking.discount.discountType === "percentage") {
      discountHtml = `
        <tr bgcolor="#e3ecf7">
          <td style="padding: 8px 20px;">
            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Discount:</strong></p>
          </td>
          <td style="padding: 8px 20px; text-align: right;">
            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${Number(booking.discount.discountValue).toFixed(0)}%</p>
          </td>
        </tr>
      `;
    } else if (booking.discount.discountType === "fixed") {
      discountHtml = `
        <tr bgcolor="#e3ecf7">
          <td style="padding: 8px 20px;">
            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Discount:</strong></p>
          </td>
          <td style="padding: 8px 20px; text-align: right;">
            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">£${Number(booking.discount.discountValue).toFixed(2)}</p>
          </td>
        </tr>
      `;
    }

    discountHtml += `
      <tr bgcolor="#e3ecf7">
        <td style="padding: 8px 20px;">
          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Discount Amount:</strong></p>
        </td>
        <td style="padding: 8px 20px; text-align: right;">
          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">£${discountAmount.toFixed(2)}</p>
        </td>
      </tr>
      <tr bgcolor="#e3ecf7">
        <td style="padding: 8px 20px;">
          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Discount Code:</strong></p>
        </td>
        <td style="padding: 8px 20px; text-align: right;">
          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${discountCode}</p>
        </td>
      </tr>
    `;
  }

  if (booking.obFlightNoUnknown || booking.ibFlightNoUnknown) {
    flightDetailsMessage = `
        <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
          <tbody>
              <tr>
                <td style="">
                    <table class="container ml-36 ml-default-border" width="640" bgcolor="#FAF8F4" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #593624; width: 640px; min-width: 640px;">
                      <tbody>
                          <tr>
                            <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                          </tr>
                          <tr>
                            <td class="row" style="padding: 0 50px;">
                                <h2 style="font-family: 'Inter', sans-serif; color: #593624; font-size: 24px; line-height: 125%; font-weight: normal; font-style: normal; text-decoration: none;margin-top: 20px; margin-bottom: 20px;"><strong>Important Information:</strong></h2>
                                <p style="font-family: 'Manrope', sans-serif; color: #593624; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">You’ve indicated that some or all of your flight details are
                                  not yet available. In order for us to monitor your return
                                  flight and ensure your car is ready and waiting when you
                                  arrive back, it’s essential that we have this information
                                  before you travel.
                                </p>
                                <p style="font-family: 'Manrope', sans-serif; color: #593624; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">Without your flight details, we won’t be able to track delays
                                  or changes to your return journey — which could impact our
                                  ability to deliver a seamless service.
                                </p>
                                <p style="font-family: 'Manrope', sans-serif; color: #593624; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 0;">You can update your booking at any time by logging into your
                                  account so please update your booking when you are able to
                                  provide this information. Click on the login button in this email to log into your account.
                                </p>
                            </td>
                          </tr>
                          <tr>
                            <td height="50" style="line-height: 50px;"></td>
                          </tr>
                      </tbody>
                    </table>
                </td>
              </tr>
              <tr bgcolor="#ffffff">
                <td class="ml-default-border container" height="40" style="line-height: 40px; min-width: 640px;"></td>
              </tr>
          </tbody>
        </table>
        <!--  -->
        <!--  -->
    `;
  }

  const domain = "https://hilltoplodgeparking.com";

  const htmlBody = `<body style="margin: 0 !important; padding: 0 !important; background-color:#c4f3ff;">
          <div class="document" role="article" aria-roledescription="email" aria-label="" lang="" dir="ltr" style="background-color:#c4f3ff; line-height: 100%; font-size:medium; font-size:max(16px, 1rem);">
            <!--[if gte mso 9]>
            <v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t" if="variable.bodyBackgroundImage.value">
              <v:fill type="tile" src="" color="#c4f3ff"/>
            </v:background>
            <![endif]-->
            <table width="100%" align="center" cellspacing="0" cellpadding="0" border="0">
              <tbody>
                  <tr>
                    <td class="" background="" bgcolor="#c4f3ff" align="center" valign="top" style="padding: 30px 8px;">
                        <table width="640" class="wrapper" align="center" border="0" cellpadding="0" cellspacing="0" style="
                          max-width: 640px;
                          border-radius:30px; border-collapse: separate!important; overflow: hidden;
                          ">
                          <tbody>
                              <tr>
                                <td align="center">
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-4 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="
                                                  width: 640px; min-width: 640px;
                                                  ;
                                                  ">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="40" style="line-height: 40px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <table align="center" width="100%" border="0" cellspacing="0" cellpadding="0">
                                                              <tbody>
                                                                  <tr>
                                                                    <td class="col mobile-center" align="left" width="250">
                                                                        <img src="${domain}/img/emails/logo-g.png" border="0" alt="" width="131.63636363636363" class="logo" style="max-width: 131.63636363636363px; display: inline-block;">
                                                                    </td>
                                                                    <td class="col" width="40" height="30" style="line-height: 30px;"></td>
                                                                    <td class="col mobile-center" align="right" width="250">
                                                                        <table class="mobile-mx-auto" role="presentation" cellpadding="0" cellspacing="0" border="0">
                                                                          <tbody>
                                                                              <tr>
                                                                                <td align="center" valign="middle" width="20" ng-show="slink.link != ''" style="padding: 0 5px 0 0;">
                                                                                    <a href="https://www.facebook.com/profile.php?id=61578201642617" target="blank" style="text-decoration: none;">
                                                                                    <img src="${domain}/img/emails/facebook.png" width="20" alt="facebook">
                                                                                    </a>
                                                                                </td>
                                                                                <td align="center" valign="middle" width="20" ng-show="slink.link != ''" style="padding: 0 5px;">
                                                                                    <a href="https://x.com/HilltopLodgP" target="blank" style="text-decoration: none;">
                                                                                    <img src="${domain}/img/emails/x.png" width="20" alt="x">
                                                                                    </a>
                                                                                </td>
                                                                                <td align="center" valign="middle" width="20" ng-show="slink.link != ''" style="padding: 0 0 0 5px;">
                                                                                    <a href="https://www.instagram.com/hilltoplodgeparkinguk/" target="blank" style="text-decoration: none;">
                                                                                    <img src="${domain}/img/emails/instagram.png" width="20" alt="instagram">
                                                                                    </a>
                                                                                </td>
                                                                              </tr>
                                                                          </tbody>
                                                                        </table>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="20" style="line-height: 20px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-12 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="30" style="line-height: 30px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Booking Confirmation</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-14 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 0;">Thank you for booking your Gatwick Airport parking with Hilltop Lodge Meet &amp; Greet! Please check your booking details below.</p>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="20" style="line-height: 20px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-16 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="10" style="line-height: 10px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" width="100%" id="tableBlock-16" style="table-layout: fixed;">
                                                              <tbody>
                                                                  <tr>
                                                                    <td align="center">
                                                                        <div class="table-responsive" style="display: block; width: 100%; overflow-x: auto; -ms-overflow-style: -ms-autohiding-scrollbar;">
                                                                          <table role="presentation" bgcolor="#F7EEE3" cellpadding="0" cellspacing="0" align="center" width="100%" style="border-radius: 15px; border-collapse: separate !important; overflow: hidden; margin-bottom: 20px;">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td style="padding: 12px 20px 8px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Booking Reference:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 12px 20px 8px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><b>${bookingId}</b></p>
                                                                                </td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Customer Name:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.user.firstName + " " + booking.user.lastName}</p>
                                                                                </td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Contact Phone:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.user.telephone}</p>
                                                                                </td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Email:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.user.email}</p>
                                                                                </td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Service:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.carPark.name}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Arrival Date & Time:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${formattedArrDate + " - " + formattedArrTime}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Return Date & Time:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${formattedRetDate + " - " + formattedRetTime}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Outbound Terminal:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.obTerminal || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Outbound Flight Number:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.obFlightNo || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Inbound Terminal:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.ibTerminal || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Inbound Flight Number:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.ibFlightNo || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Vehicle Manufacturer:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.vManufacturer || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Vehicle Model:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.vModel || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Vehicle Colour:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.vColor || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr>
                                                                                <td style="padding: 8px 20px 24px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Vehicle Registration:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 12px 20px 24px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">${booking.vRegistration || "Not yet known"}</p>
                                                                                </td>
                                                                              </tr>

                                                                              <tr bgcolor="#e3ecf7">
                                                                                <td style="padding: 12px 20px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;"><strong>Subtotal:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 12px 20px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 14px; line-height: 150%; margin-bottom: 0;">£${totalBeforeDiscount}</p>
                                                                                </td>
                                                                              </tr>
                                                                              ${discountHtml}
                                                                              <tr bgcolor="#e3ecf7">
                                                                                <td style="padding: 8px 20px 24px;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 18px; line-height: 150%; margin-bottom: 0;"><strong>Total:</strong></p>
                                                                                </td>
                                                                                <td style="padding: 8px 20px 24px; text-align: right;">
                                                                                  <p style="font-family: 'Inter', sans-serif; color: #000000; font-size: 18px; line-height: 150%; margin-bottom: 0;"><b>£${amount}</b></p>
                                                                                </td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table>
                                                                        </div>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="40" style="line-height: 40px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    ${flightDetailsMessage}
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-38 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: separate!important; border-radius: 8px;">
                                                              <tbody>
                                                                  <tr>
                                                                    <td class="row" bgcolor="#ffffff" style="padding: 40px; border: 1px solid #E6E6E6; border-radius: 7px;">
                                                                        <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                                          <tbody>
                                                                              <tr>
                                                                                <td>
                                                                                    <h2 style="font-family: 'Inter', sans-serif; color: #000000; font-size: 29px; line-height: 125%; font-weight: normal; font-style: normal; text-decoration: none; ;margin-bottom: 10px; text-align: center;">Login to your account</h2>
                                                                                    <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 0; text-align: center;">You can view and update your booking details from your account dashboard. Click on the button below to log into your account.</p>
                                                                                </td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td height="30" style="line-height: 30px;"></td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td align="center">
                                                                                    <a href="https://hilltoplodgeparking.com/login"
                                                                                      style="display:inline-block; padding:12px 24px; background-color:#d2f34c; color:#244034; font-weight:600; text-align:center; text-decoration:none; border-radius:8px; font-family:Arial, sans-serif;">
                                                                                    Login to My Account
                                                                                    </a>
                                                                                </td>
                                                                              </tr>
                                                                          </tbody>
                                                                        </table>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="40" style="line-height: 40px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-42 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Arrival / Return Instructions:</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-44 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 0;">Please take time to read and understand the arrival and return instructions. It is important that you follow these to ensure a smooth drop-off and pick-up experience.</p>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="20" style="line-height: 20px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-46 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Arrival (Drop-off) - Gatwick North Terminal:</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-48 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">If you are flying from Gatwick North terminal please follow the drop-off instructions below:</p>
                                                          <table class="container ml-48 ml-default-border" width="100%" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="border-radius:15px; border-collapse: separate!important; overflow: hidden; background-color:#f5f5f5; padding: 20px; ">
                                                            <tbody>
                                                                <tr>
                                                                  <td>
                                                                      <ul style="padding-left: 20px; margin: 15px 0 0 0; font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%;">
                                                                        <li style="margin-bottom: 10px;">Firstly, please call us on 0333 444 0286 when you are around 10 minutes away from Gatwick Airport so we can inform your driver.</li>
                                                                        <li style="margin-bottom: 10px;">Exit the M23 at junction 9.</li>
                                                                        <li style="margin-bottom: 10px;">At the first roundabout (J9a), go straight ahead towards the North Terminal.</li>
                                                                        <li style="margin-bottom: 10px;">At the next roundabout, take the first exit signposted North Terminal.</li>
                                                                        <li style="margin-bottom: 10px;">Move into the left‑hand lane and approach the entrance barriers to the Short Stay car parks (Car Park 5 & 6), which will be directly ahead.</li>
                                                                        <li style="margin-bottom: 10px;">Take your ticket and keep it safe. You will need to hand it to your driver.</li>
                                                                        <li style="margin-bottom: 10px;">Follow the detailed instructions we gave you when you called us to find your personal parking spot.</li>
                                                                        <li style="margin-bottom: 10px;">Once you are parked up call us on 0333 444 0286 to confirm that you have parked.</li>
                                                                        <li style="margin-bottom: 10px;">Your driver will be with you in a couple of minutes to carry out the vehicle inspection and take your keys.</li>
                                                                      </ul>
                                                                  </td>
                                                                </tr>
                                                            </tbody>
                                                          </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row">
                                                          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 30px; margin-bottom: 20px; padding-left: 60px; padding-right: 60px;"><b>If you have any problems during drop-off, please call us on 0333 444 0286.</b></p>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-46 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Arrival (Drop-off) - Gatwick South Terminal:</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-48 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">If you are flying from Gatwick South terminal please follow the drop-off instructions below:</p>
                                                            <table class="container ml-48 ml-default-border" width="100%" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="border-radius:15px; border-collapse: separate!important; overflow: hidden; background-color:#f5f5f5; padding: 20px; ">
                                                              <tbody>
                                                                  <tr>
                                                                    <td>
                                                                      <ul style="padding-left: 20px; margin: 15px 0 0 0; font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%;">
                                                                        <li style="margin-bottom: 10px;">Firstly, please call us on 0333 444 0286 when you are around 10 minutes away from Gatwick Airport so we can inform your driver.</li>
                                                                        <li style="margin-bottom: 10px;">Exit the M23 at junction 9.</li>
                                                                        <li style="margin-bottom: 10px;">At the first roundabout (J9a), turn left into the filter lane and follow signs for the South Terminal.</li>
                                                                        <li style="margin-bottom: 10px;">Once you merge onto the South Terminal access road, move into the right-hand lane and follow signs for "Short Stay" Car Parks.</li>
                                                                        <li style="margin-bottom: 10px;">Pass Hilton South Terminal, then take the third turning on the right into Car Parks 1, 2, or 3 (Short Stay South).</li>
                                                                        <li style="margin-bottom: 10px;">You’ll immediately see the entrance barriers to Short Stay Car Parks 1–3 (South) directly ahead.</li>
                                                                        <li style="margin-bottom: 10px;">Take your ticket and keep it safe. You will need to hand it to your driver.</li>
                                                                        <li style="margin-bottom: 10px;">Follow the detailed instructions we gave you when you called us to find your personal parking spot.</li>
                                                                        <li style="margin-bottom: 10px;">Once you are parked up call us on 0333 444 0286 to confirm that you have parked.</li>
                                                                        <li style="margin-bottom: 10px;">Your driver will be with you in a couple of minutes to carry out the vehicle inspection and take your keys.</li>
                                                                      </ul>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                            </ul>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row">
                                                          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 30px; margin-bottom: 20px; padding-left: 60px; padding-right: 60px;"><b>If you have any problems during drop-off, please call us on 0333 444 0286.</b></p>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-50 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Return (Pick-up) - Gatwick North Terminal:</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-52 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">If you are returning into Gatwick North terminal please follow the pick-up instructions below:</p>
                                                            <table class="container ml-48 ml-default-border" width="100%" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="border-radius:15px; border-collapse: separate!important; overflow: hidden; background-color:#f5f5f5; padding: 20px; ">
                                                              <tbody>
                                                                  <tr>
                                                                    <td>
                                                                        <ul style="padding-left: 20px; margin: 15px 0 0 0; font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%;">
                                                                          <li style="margin-bottom: 10px;">After your flight has landed please call us on 0333 444 0286 when you get to baggage reclaim. We will give you detailed instructions on where to go to pickup your car.</li>
                                                                          <li style="margin-bottom: 10px;">Once you have picked up your bags, exit the baggage hall on the ground floor and follow the signs for "Way Out", "Car Parks" or "Short Stay".</li>
                                                                          <li style="margin-bottom: 10px;">Turn left when you reach the main arrivals corridor. You’ll see clearly marked overhead signs directing you to Car Park 5 & 6 (Short Stay North).</li>
                                                                          <li style="margin-bottom: 10px;">Proceed along the covered walkway, going past the terminal exit turnstiles, until you reach the short-stay par-park.</li>
                                                                          <li style="margin-bottom: 10px;">Follow the detailed directions that we gave you when you called us from baggage reclaim.</li>
                                                                        </ul>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row">
                                                          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 30px; margin-bottom: 0; padding-left: 60px; padding-right: 60px;"><b>If you have any problems during pick-up, please call us on 0333 444 0286.</b></p>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="20" style="line-height: 20px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-46 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Return (Pick-up) - Gatwick South Terminal:</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-48 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 20px;">If you are returning into Gatwick South terminal please follow the drop-off instructions below:</p>
                                                            <table class="container ml-48 ml-default-border" width="100%" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="border-radius:15px; border-collapse: separate!important; overflow: hidden; background-color:#f5f5f5; padding: 20px; ">
                                                              <tbody>
                                                                  <tr>
                                                                    <td>
                                                                        <ul style="padding-left: 20px; margin: 15px 0 0 0; font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%;">
                                                                          <li style="margin-bottom: 10px;">After your flight has landed please call us on 0333 444 0286 when you get to baggage reclaim. We will give you detailed instructions on where to go to pickup your car.</li>
                                                                          <li style="margin-bottom: 10px;">After collecting your luggage and passing customs, follow the yellow signs for "Long & Short Stay car parks" and "All car parks".</li>
                                                                          <li style="margin-bottom: 10px;">Head straight across the covered forecourt and over Westway (you’ll see clear directional signs), toward the Short Stay South Car Parks 1, 2, and 3.</li>
                                                                          <li style="margin-bottom: 10px;">Follow the detailed directions that we gave you when you called us from baggage reclaim.</li>
                                                                        </ul>
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                            </ul>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row">
                                                          <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 30px; margin-bottom: 20px; padding-left: 60px; padding-right: 60px;"><b>If you have any problems during pick-up, please call us on 0333 444 0286.</b></p>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-54 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <h1 style="font-family: 'Inter', sans-serif; color: #104754; font-size: 24px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; ;margin-bottom: 10px; margin-bottom: 0;">Need to cancel?</h1>
                                                        </td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-56 ml-default-border" width="640" bgcolor="#ffffff" align="center" border="0" cellspacing="0" cellpadding="0" style="color: #515856; width: 640px; min-width: 640px;">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="20" style="line-height: 20px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <p style="font-family: 'Inter', sans-serif; color: #515856; font-size: 17px; line-height: 165%; margin-top: 0; margin-bottom: 0;">No problem — just let us know at least 24 hours before your booked start time and we’ll issue a full refund.<br><br>
                                                              If you cancel within 24 hours of your start time, or if no notice is given, we’re unable to refund your booking in line with our terms and conditions.<br><br>
                                                              Please note: we’re also unable to issue a refund for partially used bookings.<br><br>
                                                              Please contact us at <a href="mailto:info@hilltoplodgeparking.com">info@hilltoplodgeparking.com</a> or on 0333 444 0286 to cancel.
                                                            </p>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="70" style="line-height: 70px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                    <!--  -->
                                    <table class="ml-default" width="100%" bgcolor="" border="0" cellspacing="0" cellpadding="0">
                                      <tbody>
                                          <tr>
                                            <td style="">
                                                <table class="container ml-58 ml-default-border" width="640" bgcolor="#104754" align="center" border="0" cellspacing="0" cellpadding="0" style="
                                                  width: 640px; min-width: 640px;
                                                  ;
                                                  ">
                                                  <tbody>
                                                      <tr>
                                                        <td class="ml-default-border container" height="40" style="line-height: 40px; min-width: 640px;"></td>
                                                      </tr>
                                                      <tr>
                                                        <td class="row" style="padding: 0 50px;">
                                                            <table align="center" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                              <tbody>
                                                                  <tr>
                                                                    <td class="col" align="left" width="250" valign="top" style="text-align: left!important;">
                                                                        <h5 style="font-family: 'Manrope', sans-serif; color: #ffffff; font-size: 14px; line-height: 125%; font-weight: bold; font-style: normal; text-decoration: none; margin-bottom: 6px;">Hilltop Lodge Parking</h5>
                                                                        <p style="font-family: 'Manrope', sans-serif; color: #ffffff; font-size: 13px; line-height: 150%; margin-bottom: 6px;"><a href="https://www.hilltoplodgeparking.com" target="_blank" style="color:#ffffff;text-decoration:none;">www.hilltoplodgeparking.com</a></p>
                                                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                                                          <tbody>
                                                                              <tr>
                                                                                <td height="16" style="line-height: 16px;"></td>
                                                                              </tr>
                                                                              <tr>
                                                                                <td>
                                                                                    <table class="**$class**" role="presentation" cellpadding="0" cellspacing="0" border="0">
                                                                                      <tbody>
                                                                                          <tr>
                                                                                            <td align="center" valign="middle" width="18" ng-show="slink.link != ''" style="padding: 0 5px 0 0;">
                                                                                                <a href="https://www.facebook.com/profile.php?id=61578201642617" target="blank" style="text-decoration: none;">
                                                                                                <img src="${domain}/img/emails/facebook-c.png" width="18" alt="facebook">
                                                                                                </a>
                                                                                            </td>
                                                                                            <td align="center" valign="middle" width="18" ng-show="slink.link != ''" style="padding: 0 5px;">
                                                                                                <a href="https://x.com/HilltopLodgP" target="blank" style="text-decoration: none;">
                                                                                                <img src="${domain}/img/emails/x-c.png" width="18" alt="x">
                                                                                                </a>
                                                                                            </td>
                                                                                            <td align="center" valign="middle" width="18" ng-show="slink.link != ''" style="padding: 0 0 0 5px;">
                                                                                                <a href="https://www.instagram.com/hilltoplodgeparkinguk/" target="blank" style="text-decoration: none;">
                                                                                                <img src="${domain}/img/emails/instagram-c.png" width="18" alt="instagram">
                                                                                                </a>
                                                                                            </td>
                                                                                          </tr>
                                                                                      </tbody>
                                                                                    </table>
                                                                                </td>
                                                                              </tr>
                                                                          </tbody>
                                                                        </table>
                                                                    </td>
                                                                    <td class="col" width="40" height="30" style="line-height: 30px;"></td>
                                                                    <td class="col" align="left" width="250" valign="top" style="text-align: left!important;">
                                                                    </td>
                                                                  </tr>
                                                              </tbody>
                                                            </table>
                                                        </td>
                                                      </tr>
                                                      <tr>
                                                        <td height="40" style="line-height: 40px;"></td>
                                                      </tr>
                                                  </tbody>
                                                </table>
                                            </td>
                                          </tr>
                                      </tbody>
                                    </table>
                                    <!--  -->
                                </td>
                              </tr>
                          </tbody>
                        </table>
                    </td>
                  </tr>
              </tbody>
            </table>
        </div>
      </body>`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    bcc: isProd
      ? ["phil@hilltoplodgeparking.com", process.env.TRUSTPILOT_BCC_EMAIL]
      : ["phil@hilltoplodgeparking.com"],
    subject: `${isProd ? "" : "[DEV] "}Your Hilltop Lodge Parking Booking`,
    html: htmlBody,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(
      `Booking confirmation sent to ${to}. Message ID: ${info.messageId}`,
    );
  } catch (error) {
    console.error("Email send error:", error);

    // Send alert to Phil on failure
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: "phil@hilltoplodgeparking.com",
        subject: "[ALERT] Email Send Failure",
        html: `
          <p><strong>Failed to send email to:</strong> ${to}</p>
          <p><strong>Subject:</strong> Your Hilltop Lodge Parking Booking</p>
          <p><strong>Error:</strong> ${error.message}</p>
          <pre style="background: #f3f3f3; padding: 10px;">${error.stack}</pre>
        `,
      });
      console.log("Failure alert sent to phil@hilltoplodgeparking.com");
    } catch (alertError) {
      console.error("Failed to send failure alert:", alertError);
    }
  }
};

export const sendZeroResultsEmail = async ({
  arrDate,
  arrTime,
  retDate,
  retTime,
  discountCode,
  overlapsTooHigh,
  quoteUuid,
  duration,
  extra = {},
}) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: "phil@hilltoplodgeparking.com",
    subject: "ZERO RESULTS QUOTE RETURNED TO USER - PROD? - " + isProd,
    html: `
      <h2>Zero-Results Quote Alert</h2>
      <p>A user requested a quote but received <strong>zero results</strong>.</p>
      <ul>
        <li><strong>Quote PROD:</strong> ${isProd}</li>
        <li><strong>Quote UUID:</strong> ${quoteUuid}</li>
        <li><strong>Arrival:</strong> ${arrDate} ${arrTime}</li>
        <li><strong>Return:</strong> ${retDate} ${retTime}</li>
        <li><strong>Duration:</strong> ${duration} day(s)</li>
        <li><strong>Discount Code:</strong> ${discountCode || "—"}</li>
        <li><strong>Overlaps Too High:</strong> ${overlapsTooHigh}</li>
        <li><strong>Caller IP:</strong> ${extra.ip || "unknown"}</li>
        <li><strong>User Agent:</strong> ${extra.ua || "unknown"}</li>
        <li><strong>Timestamp (UTC):</strong> ${new Date().toISOString()}</li>
      </ul>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export const sendGeneralEmail = async (to, subject, html) => {
  console.log("sendGeneralEmail...");
  console.log("to: ", to);
  console.log("subject: ", subject);
  console.log("html: ", html);

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  };
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending email alert:", error);
  }
};
