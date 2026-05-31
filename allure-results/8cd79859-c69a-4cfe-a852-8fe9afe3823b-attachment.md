# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario1.spec.ts >> Scenario 1 - Outstation Cab Booking >> Test Case 2 - From To Location and Date Time Selection
- Location: tests\scenario1.spec.ts:18:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#hr').getByText('2 Hr.', { exact: true })
    - locator resolved to <li class="blurHr" onclick="Hour(2)">2 Hr.</li>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <ul>…</ul> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <ul>…</ul> intercepts pointer events
    - retrying click action
      - waiting 100ms
    23 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <ul>…</ul> intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic:
    - generic [ref=e5]:
      - link "easemytrip.com" [ref=e7] [cursor=pointer]:
        - /url: /
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "FLIGHTS" [ref=e13] [cursor=pointer]:
            - /url: https://www.easemytrip.com/flights.html
            - generic [ref=e15]: FLIGHTS
        - listitem [ref=e16]:
          - link "HOTELS" [ref=e17] [cursor=pointer]:
            - /url: https://www.easemytrip.com/hotels/
            - generic [ref=e19]: HOTELS
        - listitem [ref=e20]:
          - link "TRAINS" [ref=e21] [cursor=pointer]:
            - /url: https://www.easemytrip.com/railways/
            - generic [ref=e23]: TRAINS
        - listitem [ref=e24]:
          - link "BUS" [ref=e25] [cursor=pointer]:
            - /url: https://www.easemytrip.com/bus/
            - generic [ref=e27]: BUS
        - listitem [ref=e28]:
          - link "HOLIDAYS" [ref=e29] [cursor=pointer]:
            - /url: https://www.easemytrip.com/holidays/
            - generic [ref=e31]: HOLIDAYS
        - listitem [ref=e32]:
          - link "CABS" [ref=e33] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/
            - generic [ref=e35]: CABS
        - listitem [ref=e36]:
          - link "Activities" [ref=e37] [cursor=pointer]:
            - /url: https://www.easemytrip.com/activities/
            - generic [ref=e39]: Activities
        - listitem [ref=e40]:
          - link "Visa" [ref=e41] [cursor=pointer]:
            - /url: https://www.easemytrip.com/visa-booking/
            - generic [ref=e43]: Visa
        - listitem [ref=e44] [cursor=pointer]:
          - generic [ref=e47]: More
          - generic:
            - link "EaseMyTrip Cards Apply now to get Rewards" [ref=e48]:
              - /url: https://www.emtcards.in/
              - generic [ref=e50]:
                - generic [ref=e51]: EaseMyTrip Cards
                - generic [ref=e52]: Apply now to get Rewards
            - link "EasyEloped For Romantic Getaways" [ref=e53]:
              - /url: https://www.easyeloped.com
              - generic [ref=e55]:
                - generic [ref=e56]: EasyEloped
                - generic [ref=e57]: For Romantic Getaways
            - link "EasyDarshan Spiritual Tours in India" [ref=e58]:
              - /url: https://www.easydarshan.com
              - generic [ref=e60]:
                - generic [ref=e61]: EasyDarshan
                - generic [ref=e62]: Spiritual Tours in India
            - link "Airport Experience Enjoy airport service" [ref=e63]:
              - /url: https://www.easemytrip.com/airport-experience.html
              - generic [ref=e65]:
                - generic [ref=e66]: Airport Experience
                - generic [ref=e67]: Enjoy airport service
            - link "Gift Card Buy giftcards here" [ref=e68]:
              - /url: https://www.easemytrip.com/giftcard
              - generic [ref=e70]:
                - generic [ref=e71]: Gift Card
                - generic [ref=e72]: Buy giftcards here
            - link "EaseMy Check Best latest offers" [ref=e73]:
              - /url: https://www.easemytrip.com/deals.html
              - generic [ref=e75]:
                - generic [ref=e76]: EaseMy
                - generic [ref=e77]: Check Best latest offers
      - generic [ref=e78]:
        - generic [ref=e79]:
          - generic [ref=e81] [cursor=pointer]:
            - generic [ref=e83]: Customer Service
            - generic:
              - generic [ref=e87]:
                - generic [ref=e88]: Call Support
                - generic [ref=e89]: "Tel : 011 - 43131313, 43030303"
              - link "Mail Support Care@easemytrip.com" [ref=e90]:
                - /url: mailto:care@easemytrip.com
                - generic [ref=e92]:
                  - generic [ref=e93]: Mail Support
                  - generic [ref=e94]: Care@easemytrip.com
          - img "Toggle contrast mode" [ref=e97] [cursor=pointer]
        - generic [ref=e98] [cursor=pointer]:
          - generic [ref=e99]: Login or Signup
          - generic:
            - generic [ref=e102]:
              - generic [ref=e103]: Customer Login
              - generic [ref=e104]: Login & check bookings
            - link "Corporate Travel Login corporate account" [ref=e105]:
              - /url: https://www.easemytrip.com/corporate/
              - generic [ref=e107]:
                - generic [ref=e108]: Corporate Travel
                - generic [ref=e109]: Login corporate account
            - link "Agent Login Login your agent account" [ref=e110]:
              - /url: https://www.easemytrip.com/agents/
              - generic [ref=e112]:
                - generic [ref=e113]: Agent Login
                - generic [ref=e114]: Login your agent account
            - link "My Booking Manage your bookings here" [ref=e115]:
              - /url: https://mybookings.easemytrip.com/
              - generic [ref=e117]:
                - generic [ref=e118]: My Booking
                - generic [ref=e119]: Manage your bookings here
    - navigation [ref=e120]:
      - generic [ref=e121]:
        - generic [ref=e122] [cursor=pointer]: ✖
        - img "EMT logo" [ref=e124] [cursor=pointer]
      - list [ref=e125]:
        - listitem [ref=e126]:
          - link "Features" [ref=e127] [cursor=pointer]:
            - /url: "#"
            - text: Features
        - listitem [ref=e129]:
          - link "Services" [ref=e130] [cursor=pointer]:
            - /url: "#"
            - text: Services
        - listitem [ref=e132]:
          - link "Portfolio" [ref=e133] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e134]:
          - link "Overview" [ref=e135] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e136]:
          - link "Shortcuts" [ref=e137] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e138]:
          - link "Feedback" [ref=e139] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e140]:
    - generic [ref=e143]:
      - generic [ref=e144]:
        - list [ref=e146]:
          - listitem [ref=e147] [cursor=pointer]:
            - generic [ref=e148]: Airport Transfer
          - listitem [ref=e149] [cursor=pointer]:
            - generic [ref=e150]: Outstation
          - listitem [ref=e151] [cursor=pointer]:
            - generic [ref=e152]: Hourly
        - heading "Book Online Cab" [level=1] [ref=e153]
      - generic [ref=e155]:
        - generic [ref=e157] [cursor=pointer]:
          - generic [ref=e158]: From
          - generic [ref=e159]: Delhi
        - generic [ref=e162] [cursor=pointer]:
          - generic [ref=e163]: To
          - generic [ref=e164]: Manali
          - generic [ref=e165]: Kullu,Himachal Pradesh
        - generic [ref=e166]:
          - generic [ref=e167]:
            - generic [ref=e168] [cursor=pointer]: Pick-Up Date & Time
            - textbox "Select Date" [ref=e172] [cursor=pointer]: 27 May 2026
            - generic [ref=e173] [cursor=pointer]: 10:00 AM
            - generic [ref=e174]:
              - generic [ref=e175]:
                - generic [ref=e176]: 04:25
                - generic [ref=e177]:
                  - generic [ref=e179] [cursor=pointer]: AM
                  - generic [ref=e181] [cursor=pointer]: PM
              - generic [ref=e182]:
                - list [ref=e184]:
                  - listitem: 1 Hr.
                  - listitem: 2 Hr.
                  - listitem: 3 Hr.
                  - listitem [ref=e185] [cursor=pointer]: 4 Hr.
                  - listitem [ref=e186] [cursor=pointer]: 5 Hr.
                  - listitem [ref=e187] [cursor=pointer]: 6 Hr.
                  - listitem [ref=e188] [cursor=pointer]: 7 Hr.
                  - listitem [ref=e189] [cursor=pointer]: 8 Hr.
                  - listitem [ref=e190] [cursor=pointer]: 9 Hr.
                  - listitem [ref=e191] [cursor=pointer]: 10 Hr.
                  - listitem [ref=e192] [cursor=pointer]: 11 Hr.
                  - listitem [ref=e193] [cursor=pointer]: 12 Hr.
                - list [ref=e195]:
                  - listitem [ref=e196] [cursor=pointer]: 00 Min.
                  - listitem [ref=e197] [cursor=pointer]: 05 Min.
                  - listitem [ref=e198] [cursor=pointer]: 10 Min.
                  - listitem [ref=e199] [cursor=pointer]: 15 Min.
                  - listitem [ref=e200] [cursor=pointer]: 20 Min.
                  - listitem [ref=e201] [cursor=pointer]: 25 Min.
                  - listitem [ref=e202] [cursor=pointer]: 30 Min.
                  - listitem [ref=e203] [cursor=pointer]: 35 Min.
                  - listitem [ref=e204] [cursor=pointer]: 40 Min.
                  - listitem [ref=e205] [cursor=pointer]: 45 Min.
                  - listitem [ref=e206] [cursor=pointer]: 50 Min.
                  - listitem [ref=e207] [cursor=pointer]: 55 Min.
              - generic [ref=e208] [cursor=pointer]: Done
          - generic [ref=e209]:
            - generic [ref=e210] [cursor=pointer]: Return Date & Time
            - paragraph [ref=e212] [cursor=pointer]:
              - text: Book a round trip
              - text: to save more
        - generic [ref=e213] [cursor=pointer]: SEARCH
    - link "bus Banner" [ref=e217] [cursor=pointer]:
      - /url: https://www.easemytrip.com/tourism/morocco/morocco.html?utm_source=tourism&utm_campaign=morocco
      - img "bus Banner" [ref=e218]
    - generic [ref=e219]:
      - generic [ref=e220]:
        - generic [ref=e223]: Exclusive Offers
        - generic [ref=e225]:
          - generic [ref=e226]:
            - group "1 / 13" [ref=e227]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e228] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e229]:
                  - img "Deal of the Day" [ref=e230]
                  - generic [ref=e232]:
                    - generic [ref=e233]: Enjoy Offer
                    - generic [ref=e234]: Deal of the Day
                - generic [ref=e235]:
                  - generic [ref=e236]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e237]:
                    - generic [ref=e238]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e240]:
                      - generic [ref=e241]: EASEDAY
                      - img "Copy Code" [ref=e243]
            - group "2 / 13" [ref=e244]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e245] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e246]:
                  - img "Hourly Rentals" [ref=e247]
                  - generic [ref=e249]:
                    - generic [ref=e250]: Grab 10% OFF* on
                    - generic [ref=e251]: Hourly Rentals
                - generic [ref=e252]:
                  - generic [ref=e253]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e254]:
                    - generic [ref=e255]: "Valid till : 30th Jun 2026"
                    - generic [ref=e257]:
                      - generic [ref=e258]: EMTHOURLY
                      - img "Copy Code" [ref=e260]
            - group "3 / 13" [ref=e261]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e262] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e263]:
                  - img "Outstation Cabs" [ref=e264]
                  - generic [ref=e266]:
                    - generic [ref=e267]: Flat 10% OFF* on
                    - generic [ref=e268]: Outstation Cabs
                - generic [ref=e269]:
                  - generic [ref=e270]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e271]:
                    - generic [ref=e272]: "Valid till : 30th Jun 2026"
                    - generic [ref=e274]:
                      - generic [ref=e275]: EMTCAB
                      - img "Copy Code" [ref=e277]
            - group "4 / 13" [ref=e278]:
              - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e279] [cursor=pointer]':
                - /url: https://www.easemytrip.com/cabs/airport-transfer/
                - generic [ref=e280]:
                  - img "Airport Transfers" [ref=e281]
                  - generic [ref=e283]:
                    - generic [ref=e284]: Get Special Offer on
                    - generic [ref=e285]: Airport Transfers
                - generic [ref=e286]:
                  - generic [ref=e287]: Now book cabs for airport transfers and unlock special offers with us.
                  - generic [ref=e289]: "Valid till : 30th Jun 2026"
            - group "5 / 13" [ref=e290]:
              - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e291] [cursor=pointer]:
                - /url: https://www.easemytrip.com/offers/partial-payment.html
                - generic [ref=e292]:
                  - img "Pay Just 15% Now" [ref=e293]
                  - generic [ref=e295]:
                    - generic [ref=e296]: Now Travel Easily
                    - generic [ref=e297]: Pay Just 15% Now
                    - generic [ref=e298]: Rest at Drop-Off
                - generic [ref=e299]:
                  - generic [ref=e300]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                  - generic [ref=e302]: Book Now
            - group "6 / 13" [ref=e303]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e304] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e305]:
                  - img "Deal of the Day" [ref=e306]
                  - generic [ref=e308]:
                    - generic [ref=e309]: Enjoy Offer
                    - generic [ref=e310]: Deal of the Day
                - generic [ref=e311]:
                  - generic [ref=e312]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e313]:
                    - generic [ref=e314]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e316]:
                      - generic [ref=e317]: EASEDAY
                      - img "Copy Code" [ref=e319]
            - group "7 / 13" [ref=e320]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e321] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e322]:
                  - img "Hourly Rentals" [ref=e323]
                  - generic [ref=e325]:
                    - generic [ref=e326]: Grab 10% OFF* on
                    - generic [ref=e327]: Hourly Rentals
                - generic [ref=e328]:
                  - generic [ref=e329]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e330]:
                    - generic [ref=e331]: "Valid till : 30th Jun 2026"
                    - generic [ref=e333]:
                      - generic [ref=e334]: EMTHOURLY
                      - img "Copy Code" [ref=e336]
            - group "8 / 13" [ref=e337]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e338] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e339]:
                  - img "Outstation Cabs" [ref=e340]
                  - generic [ref=e342]:
                    - generic [ref=e343]: Flat 10% OFF* on
                    - generic [ref=e344]: Outstation Cabs
                - generic [ref=e345]:
                  - generic [ref=e346]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e347]:
                    - generic [ref=e348]: "Valid till : 30th Jun 2026"
                    - generic [ref=e350]:
                      - generic [ref=e351]: EMTCAB
                      - img "Copy Code" [ref=e353]
            - group "9 / 13" [ref=e354]:
              - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e355] [cursor=pointer]':
                - /url: https://www.easemytrip.com/cabs/airport-transfer/
                - generic [ref=e356]:
                  - img "Airport Transfers" [ref=e357]
                  - generic [ref=e359]:
                    - generic [ref=e360]: Get Special Offer on
                    - generic [ref=e361]: Airport Transfers
                - generic [ref=e362]:
                  - generic [ref=e363]: Now book cabs for airport transfers and unlock special offers with us.
                  - generic [ref=e365]: "Valid till : 30th Jun 2026"
            - group "10 / 13" [ref=e366]:
              - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e367] [cursor=pointer]:
                - /url: https://www.easemytrip.com/offers/partial-payment.html
                - generic [ref=e368]:
                  - img "Pay Just 15% Now" [ref=e369]
                  - generic [ref=e371]:
                    - generic [ref=e372]: Now Travel Easily
                    - generic [ref=e373]: Pay Just 15% Now
                    - generic [ref=e374]: Rest at Drop-Off
                - generic [ref=e375]:
                  - generic [ref=e376]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                  - generic [ref=e378]: Book Now
            - group "11 / 13" [ref=e379]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e380] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e381]:
                  - img "Deal of the Day" [ref=e382]
                  - generic [ref=e384]:
                    - generic [ref=e385]: Enjoy Offer
                    - generic [ref=e386]: Deal of the Day
                - generic [ref=e387]:
                  - generic [ref=e388]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e389]:
                    - generic [ref=e390]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e392]:
                      - generic [ref=e393]: EASEDAY
                      - img "Copy Code" [ref=e395]
            - group "12 / 13" [ref=e396]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e397] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e398]:
                  - img "Hourly Rentals" [ref=e399]
                  - generic [ref=e401]:
                    - generic [ref=e402]: Grab 10% OFF* on
                    - generic [ref=e403]: Hourly Rentals
                - generic [ref=e404]:
                  - generic [ref=e405]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e406]:
                    - generic [ref=e407]: "Valid till : 30th Jun 2026"
                    - generic [ref=e409]:
                      - generic [ref=e410]: EMTHOURLY
                      - img "Copy Code" [ref=e412]
            - group "13 / 13" [ref=e413]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e414] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e415]:
                  - img "Outstation Cabs" [ref=e416]
                  - generic [ref=e418]:
                    - generic [ref=e419]: Flat 10% OFF* on
                    - generic [ref=e420]: Outstation Cabs
                - generic [ref=e421]:
                  - generic [ref=e422]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e423]:
                    - generic [ref=e424]: "Valid till : 30th Jun 2026"
                    - generic [ref=e426]:
                      - generic [ref=e427]: EMTCAB
                      - img "Copy Code" [ref=e429]
          - button "Next slide" [ref=e430] [cursor=pointer]
          - button "Previous slide" [ref=e431] [cursor=pointer]
      - generic [ref=e434]:
        - generic [ref=e435]:
          - paragraph [ref=e436]: Upto 15% Discount
          - heading "City To City-Outstation Cabs" [level=2] [ref=e437]
          - paragraph [ref=e438]: Enjoy Best Price Guarantee, professional services, timely pick-up & drop-off and more!
        - link "Book Now" [ref=e440] [cursor=pointer]:
          - /url: https://www.easemytrip.com/cabs/outstation-cabs/
        - generic [ref=e441]:
          - generic [ref=e442]:
            - img "Delhi" [ref=e444]
            - generic [ref=e445]:
              - paragraph [ref=e446]: Delhi
              - generic [ref=e447]:
                - text: To-
                - link "Agra," [ref=e448] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-agra-cab-booking/
                - link "Bareilly," [ref=e449] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-bareilly-cab-booking/
                - link "Dehradun" [ref=e450] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-dehradun-cab-booking/
          - generic [ref=e451]:
            - img "Mumbai" [ref=e453]
            - generic [ref=e454]:
              - paragraph [ref=e455]: Mumbai
              - generic [ref=e456]:
                - text: To-
                - link "Shirdi," [ref=e457] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-shirdi-cab-booking/
                - link "Pune," [ref=e458] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-pune-cab-booking/
                - link "Lonavala" [ref=e459] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-lonavala-cab-booking/
          - generic [ref=e460]:
            - img "Chennai" [ref=e462]
            - generic [ref=e463]:
              - paragraph [ref=e464]: Chennai
              - generic [ref=e465]:
                - text: To-
                - link "Hosur," [ref=e466] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-hosur-cab-booking/
                - link "Tirupati ," [ref=e467] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-tirupati-cab-booking/
                - link "Bengaluru" [ref=e468] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-bengaluru-cab-booking/
          - generic [ref=e469]:
            - img "Bengaluru" [ref=e471]
            - generic [ref=e472]:
              - paragraph [ref=e473]: Bengaluru
              - generic [ref=e474]:
                - text: To-
                - link "Madikeri," [ref=e475] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-madikeri-cab-booking/
                - link "Tirupati," [ref=e476] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-tirupati-cab-booking/
                - link "Ooty" [ref=e477] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-ooty-cab-booking/
          - generic [ref=e478]:
            - img "Agra" [ref=e480]
            - generic [ref=e481]:
              - paragraph [ref=e482]: Agra
              - generic [ref=e483]:
                - text: To-
                - link "Delhi," [ref=e484] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-delhi-cab-booking/
                - link "Lucknow," [ref=e485] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-lucknow-cab-booking/
                - link "Jaipur" [ref=e486] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-jaipur-cab-booking/
          - generic [ref=e487]:
            - img "rishikesh" [ref=e489]
            - generic [ref=e490]:
              - paragraph [ref=e491]: Rishikesh
              - generic [ref=e492]:
                - text: To-
                - link "Delhi," [ref=e493] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-delhi-cab-booking/
                - link "Haridwar," [ref=e494] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-haridwar-cab-booking/
                - link "Nainital" [ref=e495] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-nainital-cab-booking/
      - generic [ref=e499]:
        - generic [ref=e500]:
          - paragraph [ref=e501]: Upto 10% Discount
          - heading "Domestic Airport Transfer" [level=2] [ref=e502]
          - paragraph [ref=e503]: Book your guaranteed airport transfer now and enjoy peace of mind with our double refund promise!
          - link "Book Now" [ref=e505] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/airport-transfer/
        - generic [ref=e506]:
          - link "Pune Pune Airport Transfer" [ref=e508] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
            - img "Pune" [ref=e510]
            - paragraph [ref=e512]: Pune Airport Transfer
          - link "Chennai Chennai Airport Transfer" [ref=e514] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
            - img "Chennai" [ref=e516]
            - paragraph [ref=e518]: Chennai Airport Transfer
          - link "Hyderabad Hyderabad Airport Transfer" [ref=e520] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
            - img "Hyderabad" [ref=e522]
            - paragraph [ref=e524]: Hyderabad Airport Transfer
          - link "Delhi Delhi Airport Transfer" [ref=e526] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
            - img "Delhi" [ref=e528]
            - paragraph [ref=e530]: Delhi Airport Transfer
          - link "Goa Goa Airport Transfer" [ref=e532] [cursor=pointer]:
            - /url: " https://www.easemytrip.com/cabs/cabs-from-goa-airport/"
            - img "Goa" [ref=e534]
            - paragraph [ref=e536]: Goa Airport Transfer
          - link "Mumbai Mumbai Airport Transfer" [ref=e538] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
            - img "Mumbai" [ref=e540]
            - paragraph [ref=e542]: Mumbai Airport Transfer
      - generic [ref=e544]:
        - generic [ref=e545]:
          - heading "Flexible Hourly Car Rentals in India" [level=2] [ref=e546]
          - paragraph [ref=e547]: Rent a car by the hour for convenient and affordable travel within major Indian cities. Enjoy the freedom to explore at your own pace.
        - generic [ref=e548]:
          - generic [ref=e550]:
            - generic [ref=e553]:
              - img "Delhi" [ref=e555]
              - generic [ref=e557]:
                - generic [ref=e558]:
                  - generic [ref=e559]:
                    - strong [ref=e560]: Delhi
                    - paragraph [ref=e561]: Delhi, India
                  - img "copy-clock" [ref=e564]
                - link "From ₹940 Book red-arrow" [ref=e566] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-delhi/
                  - generic [ref=e567]:
                    - paragraph [ref=e569]: From ₹940
                    - generic [ref=e571]:
                      - text: Book
                      - img "red-arrow" [ref=e572]
            - generic [ref=e575]:
              - img "Hyderabad-car" [ref=e577]
              - generic [ref=e579]:
                - generic [ref=e580]:
                  - generic [ref=e581]:
                    - strong [ref=e582]: Hyderabad
                    - paragraph [ref=e583]: Andhra Pradesh, India
                  - img "copy-clock" [ref=e586]
                - link "From ₹1,400 Book red-arrow" [ref=e588] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-hyderabad/
                  - generic [ref=e589]:
                    - paragraph [ref=e591]: From ₹1,400
                    - generic [ref=e593]:
                      - text: Book
                      - img "red-arrow" [ref=e594]
            - generic [ref=e597]:
              - img "Chennai-car" [ref=e599]
              - generic [ref=e601]:
                - generic [ref=e602]:
                  - generic [ref=e603]:
                    - strong [ref=e604]: Chennai
                    - paragraph [ref=e605]: Tamil Nadu, India
                  - img "copy-clock" [ref=e608]
                - link "From ₹1,500 Book red-arrow" [ref=e610] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-chennai/
                  - generic [ref=e611]:
                    - paragraph [ref=e613]: From ₹1,500
                    - generic [ref=e615]:
                      - text: Book
                      - img "red-arrow" [ref=e616]
            - generic [ref=e619]:
              - img "Bangaluru-car" [ref=e621]
              - generic [ref=e623]:
                - generic [ref=e624]:
                  - generic [ref=e625]:
                    - strong [ref=e626]: Bangaluru
                    - paragraph [ref=e627]: Karnataka, India
                  - img "copy-clock" [ref=e630]
                - link "From ₹1,200 Book red-arrow" [ref=e632] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-bengaluru/
                  - generic [ref=e633]:
                    - paragraph [ref=e635]: From ₹1,200
                    - generic [ref=e637]:
                      - text: Book
                      - img "red-arrow" [ref=e638]
            - generic [ref=e641]:
              - img "kolkata" [ref=e643]
              - generic [ref=e645]:
                - generic [ref=e646]:
                  - generic [ref=e647]:
                    - strong [ref=e648]: Kolkata
                    - paragraph [ref=e649]: Kolkata, India
                  - img "copy-clock" [ref=e652]
                - link "From ₹1,100 Book red-arrow" [ref=e654] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-kolkata/
                  - generic [ref=e655]:
                    - paragraph [ref=e657]: From ₹1,100
                    - generic [ref=e659]:
                      - text: Book
                      - img "red-arrow" [ref=e660]
            - generic [ref=e663]:
              - img "Ahmedabad-car" [ref=e665]
              - generic [ref=e667]:
                - generic [ref=e668]:
                  - generic [ref=e669]:
                    - strong [ref=e670]: Ahmedabad
                    - paragraph [ref=e671]: Ahmedabad, India
                  - img "copy-clock" [ref=e674]
                - link "From ₹1,250 Book red-arrow" [ref=e676] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-ahmedabad/
                  - generic [ref=e677]:
                    - paragraph [ref=e679]: From ₹1,250
                    - generic [ref=e681]:
                      - text: Book
                      - img "red-arrow" [ref=e682]
            - generic [ref=e685]:
              - img "jaipur-car" [ref=e687]
              - generic [ref=e689]:
                - generic [ref=e690]:
                  - generic [ref=e691]:
                    - strong [ref=e692]: Jaipur
                    - paragraph [ref=e693]: Jaipur, India
                  - img "copy-clock" [ref=e696]
                - link "From ₹1,000 Book red-arrow" [ref=e698] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-jaipur/
                  - generic [ref=e699]:
                    - paragraph [ref=e701]: From ₹1,000
                    - generic [ref=e703]:
                      - text: Book
                      - img "red-arrow" [ref=e704]
            - generic [ref=e707]:
              - img "varansi-car" [ref=e709]
              - generic [ref=e711]:
                - generic [ref=e712]:
                  - generic [ref=e713]:
                    - strong [ref=e714]: Varanasi
                    - paragraph [ref=e715]: Uttar Pradesh, India
                  - img "copy-clock" [ref=e718]
                - link "From ₹1,260 Book red-arrow" [ref=e720] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-varanasi/
                  - generic [ref=e721]:
                    - paragraph [ref=e723]: From ₹1,260
                    - generic [ref=e725]:
                      - text: Book
                      - img "red-arrow" [ref=e726]
          - generic:
            - button [ref=e727] [cursor=pointer]
            - button [ref=e728] [cursor=pointer]
      - generic [ref=e730]:
        - generic [ref=e731]:
          - heading "Seamless Overseas Airport Transfers" [level=2] [ref=e732]
          - paragraph [ref=e733]: Heading to an international destination? Pre-book your Overseas Airport Transfer and enjoy seamless rides from the airport to your hotel or any location in the city
        - generic [ref=e734]:
          - generic [ref=e736]:
            - link "landon London Airport Transfer" [ref=e739] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/london-heathrow-airport/
              - generic [ref=e740]:
                - img "landon" [ref=e742]
                - generic [ref=e744]: London Airport Transfer
            - link "Singapore Singapore Airport Transfer" [ref=e748] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/changi-international-airport/
              - img "Singapore" [ref=e750]
              - generic [ref=e752]: Singapore Airport Transfer
            - link "Dubai Dubai Airport Transfer" [ref=e756] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/dubai-airport/
              - img "Dubai" [ref=e758]
              - generic [ref=e760]: Dubai Airport Transfer
            - link "Bangkok Airport Bangkok Airport Transfer" [ref=e764] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/bangkok-suvarnabhumi-airport/
              - img "Bangkok Airport" [ref=e766]
              - generic [ref=e768]: Bangkok Airport Transfer
            - link "Abu Dhabi Abu Dhabi Ariport Transfer" [ref=e772] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/abu-dhabi-international-airport/
              - img "Abu Dhabi" [ref=e774]
              - generic [ref=e776]: Abu Dhabi Ariport Transfer
            - link "Kuala Lumpur Kuala Lumpur Airport Transfer" [ref=e780] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/kuala-lumpur-international-airport/
              - img "Kuala Lumpur" [ref=e782]
              - generic [ref=e784]: Kuala Lumpur Airport Transfer
            - link "Almaty Almaty Airport Transfer" [ref=e788] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/almaty-international-airport/
              - img "Almaty" [ref=e790]
              - generic [ref=e792]: Almaty Airport Transfer
            - link "Sharjah Sharjah Airport Transfer" [ref=e796] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/sharjah-international-airport
              - img "Sharjah" [ref=e798]
              - generic [ref=e800]: Sharjah Airport Transfer
            - link "Bali Bali Ngurah Rai Airport Transfer" [ref=e804] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/ngurah-rai-airport
              - img "Bali" [ref=e806]
              - generic [ref=e808]: Bali Ngurah Rai Airport Transfer
            - link "melbourne.t Melbourne Airport Transfer" [ref=e812] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/tullamarine-airport/
              - img "melbourne.t" [ref=e814]
              - generic [ref=e816]: Melbourne Airport Transfer
          - generic:
            - button [ref=e817] [cursor=pointer]
            - button [ref=e818] [cursor=pointer]
      - generic [ref=e820]:
        - heading "Benefits To Book Cab With Us" [level=2] [ref=e821]
        - generic [ref=e822]:
          - generic [ref=e823]:
            - img [ref=e825]
            - generic [ref=e826]:
              - paragraph [ref=e827]: 10,000+ Routes Covered
              - paragraph [ref=e828]: We ensure that you can travel to almost any city to city ride seamlessly across India.
          - generic [ref=e829]:
            - img [ref=e831]
            - generic [ref=e832]:
              - paragraph [ref=e833]: 150+ Countries Wordwide
              - paragraph [ref=e834]: No matter where you travel, EaseMyTrip provides reliable cab services globally.
          - generic [ref=e835]:
            - img [ref=e837]
            - generic [ref=e838]:
              - paragraph [ref=e839]: 100% Full Refund Policy
              - paragraph [ref=e840]: We offer free cancellation on cab bookings in select cases for your convenience.
          - generic [ref=e841]:
            - img [ref=e843]
            - generic [ref=e844]:
              - paragraph [ref=e845]: 24/7 Support
              - paragraph [ref=e846]: Our dedicated support team is available around the clock to assist you
      - generic [ref=e850]:
        - generic [ref=e851]:
          - generic [ref=e852]:
            - heading "Ride More, Pay Less! Save Up To 10% On Your Next Cab Booking." [level=2] [ref=e853]
            - paragraph [ref=e854]: Travel affordably with exclusive savings on all cab bookings.
            - paragraph [ref=e855]:
              - strong [ref=e856]: "Use Code : EMTCAB"
          - link "Book Now" [ref=e858] [cursor=pointer]:
            - /url: https://www.easemytrip.com/offers/cab-deal.html
        - img "blue-img" [ref=e860]
      - generic [ref=e863]:
        - heading "Hassle-Free Cab Booking with EaseMyTrip" [level=2] [ref=e864]
        - paragraph [ref=e865]: Are you tired of the never-ending struggle to book a cab online, especially during unfavorable weather conditions or in emergency situations? Look no further! EaseMyTrip is here to provide you with a seamless and convenient solution for all your cab booking needs. As a customer-centric company, we strive to deliver the best services to our travellers, ensuring a stress-free journey every time.
        - heading "Unmatched Variety of Cabs and Discounts" [level=3] [ref=e866]
        - paragraph [ref=e867]: At EaseMyTrip, we believe in providing our customers with a wide selection of cab options to cater to their diverse needs. Our extensive network consists of 4000+ cab operators through different vendors, ensuring you always have a reliable and comfortable mode of transportation available. Choose from a range of categories, including Hatchbacks, sedans, SUVs, and more, depending on your preferences and group size.
        - paragraph [ref=e868]: Moreover, we understand the value of saving money while traveling. That's why EaseMyTrip offers discounted rates on taxi services. By booking through our platform, you can enjoy cost-effective cab rides without compromising on quality and reliability.
        - link "Read More" [ref=e870] [cursor=pointer]:
          - /url: javascript:void(0)
      - generic [ref=e873]:
        - img [ref=e874]
        - generic [ref=e875]:
          - paragraph [ref=e876]: Hassle Free. 24X7 on-trip assistance
          - paragraph [ref=e877]:
            - img [ref=e879]
            - text: 011 - 43131313, 43030303
          - paragraph [ref=e880]:
            - img [ref=e882]
            - text: Care@easemytrip.com
      - generic [ref=e884]:
        - heading "Frequently Asked Questions" [level=3] [ref=e886]
        - generic [ref=e887]:
          - generic [ref=e889] [cursor=pointer]: How can I Book a Cab from EaseMyTrip?
          - generic [ref=e891] [cursor=pointer]: What Car Categories Do You Provide?
          - generic [ref=e893] [cursor=pointer]: Do you Offer Multiple Pickups Or Drops?
          - generic [ref=e895] [cursor=pointer]: Is There any Convenience Charge on Cab Bookings made via the Web/App?
          - generic [ref=e897] [cursor=pointer]: What should I Do If I have to Carry a Lot of Luggage during the Journey?
          - generic [ref=e899] [cursor=pointer]: How can I Find the Best Cab Booking Offers & Deals?
    - generic [ref=e901]:
      - heading "Popular Cab Services" [level=4] [ref=e902]
      - generic [ref=e903]:
        - button "Airport Taxi" [ref=e904] [cursor=pointer]
        - button "Hourly Car Rental" [ref=e905] [cursor=pointer]
        - button "Outstation Taxi" [ref=e906] [cursor=pointer]
        - button "Service Taxi" [ref=e907] [cursor=pointer]
      - generic [ref=e908]:
        - generic [ref=e909]:
          - link "Bengaluru" [ref=e911] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-bengaluru-airport/
            - generic [ref=e912]: Bengaluru
          - link "Delhi" [ref=e914] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
            - generic [ref=e915]: Delhi
          - link "Mumbai" [ref=e917] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
            - generic [ref=e918]: Mumbai
          - link "Hyderabad" [ref=e920] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
            - generic [ref=e921]: Hyderabad
        - generic [ref=e922]:
          - link "Chennai" [ref=e924] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
            - generic [ref=e925]: Chennai
          - link "Bhubaneswar" [ref=e927] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-bhubaneswar-airport/
            - generic [ref=e928]: Bhubaneswar
          - link "Goa" [ref=e930] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-goa-airport/
            - generic [ref=e931]: Goa
          - link "Pune" [ref=e933] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
            - generic [ref=e934]: Pune
        - generic [ref=e935]:
          - link "Cochin" [ref=e937] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-cochin-airport/
            - generic [ref=e938]: Cochin
          - link "Kolkata" [ref=e940] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-kolkata-airport/
            - generic [ref=e941]: Kolkata
          - link "Amritsar" [ref=e943] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-amritsar-airport/
            - generic [ref=e944]: Amritsar
          - link "Jaipur" [ref=e946] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-jaipur-airport/
            - generic [ref=e947]: Jaipur
  - generic [ref=e949]:
    - generic [ref=e952]:
      - generic [ref=e953]:
        - list [ref=e955]:
          - button "OUR OFFERINGS" [ref=e956] [cursor=pointer]
          - button "QUICK LINKS" [ref=e957] [cursor=pointer]
          - button "POPULAR DESTINATION" [ref=e958] [cursor=pointer]
          - button "INTERNATIONAL DESTINATION" [ref=e959] [cursor=pointer]
          - button "POPULAR AIRLINE" [ref=e960] [cursor=pointer]
          - button "CONNECT WITH US" [ref=e961] [cursor=pointer]
          - button "OFFERS" [ref=e962] [cursor=pointer]
          - button "EMT INSIGHTS" [ref=e963] [cursor=pointer]
          - button "MEDIA" [ref=e964] [cursor=pointer]
          - link "INVESTOR RELATIONS" [ref=e965] [cursor=pointer]:
            - /url: https://www.easemytrip.com/investor-relations.html
          - link "CURRENT OPENINGS" [ref=e966] [cursor=pointer]:
            - /url: https://www.easemytrip.com/career.html
        - generic [ref=e968]:
          - paragraph [ref=e969]: Make your travel easy with a wide range of products and services.
          - list [ref=e971]:
            - listitem [ref=e972]:
              - link "Flight" [ref=e973] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/
            - listitem [ref=e974]:
              - link "Hotels" [ref=e975] [cursor=pointer]:
                - /url: https://www.easemytrip.com/hotels/
            - listitem [ref=e976]:
              - link "Trains" [ref=e977] [cursor=pointer]:
                - /url: https://www.easemytrip.com/railways/
            - listitem [ref=e978]:
              - link "Holidays" [ref=e979] [cursor=pointer]:
                - /url: https://www.easemytrip.com/holidays/
            - listitem [ref=e980]:
              - link "Bus" [ref=e981] [cursor=pointer]:
                - /url: https://www.easemytrip.com/bus/
            - listitem [ref=e982]:
              - link "Flight Status" [ref=e983] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/flight-status/
            - listitem [ref=e984]:
              - link "Cabs" [ref=e985] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/
            - listitem [ref=e986]:
              - link "Airlines" [ref=e987] [cursor=pointer]:
                - /url: https://www.easemytrip.com/directory/airlines.html
            - listitem [ref=e988]:
              - link "Airports" [ref=e989] [cursor=pointer]:
                - /url: https://www.easemytrip.com/directory/airports-in-india.html
            - listitem [ref=e990]:
              - link "Travel Guides" [ref=e991] [cursor=pointer]:
                - /url: https://www.easemytrip.com/travel-guides.html
            - listitem [ref=e992]:
              - link "Check PNR Status" [ref=e993] [cursor=pointer]:
                - /url: https://www.easemytrip.com/railways/pnr-status/
            - listitem [ref=e994]:
              - link "EMT PRO" [ref=e995] [cursor=pointer]:
                - /url: https://www.easemytrip.com/emtpro
            - listitem [ref=e996]:
              - link "Activities" [ref=e997] [cursor=pointer]:
                - /url: https://www.easemytrip.com/activities/
            - listitem [ref=e998]:
              - link "Travel Updates" [ref=e999] [cursor=pointer]:
                - /url: https://www.easemytrip.com/travel-updates.html
            - listitem [ref=e1000]:
              - link "Corporate travel" [ref=e1001] [cursor=pointer]:
                - /url: https://www.easemytrip.com/corporate
            - listitem [ref=e1002]:
              - link "Blog" [ref=e1003] [cursor=pointer]:
                - /url: https://www.easemytrip.com/blog/
            - listitem [ref=e1004]:
              - link "Flight Check-in" [ref=e1005] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/web-check-in/
            - listitem [ref=e1006]:
              - link "VIP Cabs" [ref=e1007] [cursor=pointer]:
                - /url: https://www.easemytrip.com/bookvipcabs.html
      - generic [ref=e1008]:
        - generic [ref=e1009]:
          - img "EaseMyTrip.com" [ref=e1011]
          - paragraph [ref=e1013]: EaseMyTrip offers 'End to End' travel solutions including air tickets for more than 400 international and domestic airlines, hotel bookings for nearly 1 million hotels in India and abroad, cab booking with 4000+ cab operators, bus tickets with 2000+ bus operators, and railway tickets in India for all major cities.
        - generic [ref=e1014]:
          - generic [ref=e1015]: DOWNLOAD EASEMYTRIP APP
          - generic [ref=e1017]:
            - link "Download on Android" [ref=e1019] [cursor=pointer]:
              - /url: //play.google.com/store/apps/details?id=com.easemytrip.android
              - img "Download on Android" [ref=e1020]
            - link "Download on IOS" [ref=e1022] [cursor=pointer]:
              - /url: https://itunes.apple.com/in/app/easemytrip-flight-booking/id1053030595?mt=8
              - img "Download on IOS" [ref=e1023]
        - generic [ref=e1024]:
          - generic [ref=e1025]: SCAN QR CODE
          - img [ref=e1029]
    - generic [ref=e1030]:
      - generic [ref=e1031]: Copyright © 2026 EaseMyTrip
      - img [ref=e1033]
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | /**
  5  |  * CabsPage
  6  |  * Encapsulates all selectors and actions for the EaseMyTrip Cabs page.
  7  |  * Used by Scenario 1 tests (Outstation tab, From/To, Date, Search, Filters).
  8  |  */
  9  | export class CabsPage extends BasePage {
  10 |   // --- Locators ---
  11 |   readonly outstationTab: Locator;
  12 |   readonly fromContainer: Locator;
  13 |   readonly fromInput: Locator;
  14 |   readonly toContainer: Locator;
  15 |   readonly toInput: Locator;
  16 |   readonly pickupCalendar: Locator;
  17 |   readonly datepickerDiv: Locator;
  18 |   readonly hoursList: Locator;
  19 |   readonly minutesList: Locator;
  20 |   readonly doneButton: Locator;
  21 |   readonly searchButton: Locator;
  22 |   readonly suvCheckbox: Locator;
  23 |   readonly cabFare: Locator;
  24 |   readonly autoSuggestion: Locator;
  25 | 
  26 |   constructor(page: Page) {
  27 |     super(page);
  28 | 
  29 |     this.outstationTab      = page.getByText('Outstation').first();
  30 |     this.fromContainer      = page.locator("//div[@id='hrlysrc']");
  31 |     this.fromInput          = page.getByPlaceholder('From').first();
  32 |     this.toContainer        = page.locator("//div[@id='to']").first();
  33 |     this.toInput            = page.getByPlaceholder('To').first();
  34 |     this.pickupCalendar     = page.locator('#pickCalender').getByText('Pick-Up Date & Time');
  35 |     this.datepickerDiv      = page.getByRole('link', { name: '27' });
  36 |     this.hoursList          = page.locator('#hr').getByText('2 Hr.', { exact: true });
  37 |     this.minutesList        = page.locator('#min').getByText('00 Min.', { exact: true });
  38 |     this.doneButton         = page.locator('#timepicker').getByText('Done');
  39 |     this.searchButton       = page.locator("//div[@onclick='GetList()']");
  40 |     this.suvCheckbox        = page.locator('input#suv');
  41 |     this.cabFare            = page.locator('//div[@class="cabFare _f25 "]');
  42 |     this.autoSuggestion     = page.locator('//div[@class="auto_sugg_tttl"]').first();
  43 |   }
  44 | 
  45 |   // --- Actions ---
  46 | 
  47 |   async goto(): Promise<void> {
  48 |     await this.navigate('/cabs/');
  49 |     await this.waitForPageLoad();
  50 |   }
  51 | 
  52 |   async selectOutstationTab(): Promise<void> {
  53 |     await this.outstationTab.click();
  54 |   }
  55 | 
  56 |   async enterFromLocation(location: string): Promise<void> {
  57 |     await this.fromContainer.click();
  58 |     await this.fromInput.click();
  59 |     await this.fromInput.pressSequentially(location);
  60 |     await this.autoSuggestion.click();
  61 |   }
  62 | 
  63 |   async enterToLocation(location: string): Promise<void> {
  64 |     await this.toContainer.click();
  65 |     await this.toInput.click();
  66 |     await this.toInput.type(location);
  67 |     await this.autoSuggestion.click();
  68 |   }
  69 | 
  70 |   async selectDate(day: string): Promise<void> {
  71 |     await this.pickupCalendar.click();
  72 |     await this.datepickerDiv.click();
> 73 |     await this.hoursList.click();
     |                          ^ Error: locator.click: Test timeout of 30000ms exceeded.
  74 |     await this.minutesList.click();
  75 |     await this.doneButton.click();
  76 |   }
  77 | 
  78 |   async clickSearch(): Promise<void> {
  79 |     await this.searchButton.click();
  80 |   }
  81 | 
  82 |   async applySuvFilter(): Promise<void> {
  83 |     await this.suvCheckbox.check();
  84 |   }
  85 | 
  86 |   async getCabFareText(): Promise<string | null> {
  87 |     return this.cabFare.textContent();
  88 |   }
  89 | }
  90 | 
```