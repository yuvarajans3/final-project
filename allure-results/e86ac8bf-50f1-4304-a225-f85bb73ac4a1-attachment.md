# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario1.spec.ts >> Scenario 1 - Outstation Cab Booking >> Test Case 2 - From To Location and Date Time Selection
- Location: tests\scenario1.spec.ts:18:8

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: '30' }) resolved to 12 elements:
    1) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/cab-easeday.html">…</a> aka getByLabel('1 / 13', { exact: true }).getByRole('link', { name: 'Deal of the Day Enjoy Offer' })
    2) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/hourly-rental-cabs.html">…</a> aka getByLabel('2 / 13', { exact: true }).getByRole('link', { name: 'Hourly Rentals Grab 10% OFF*' })
    3) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/cab-deal.html">…</a> aka getByLabel('3 / 13', { exact: true }).getByRole('link', { name: 'Outstation Cabs Flat 10% OFF' })
    4) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/cabs/airport-transfer/">…</a> aka getByLabel('4 /').getByRole('link', { name: 'Airport Transfers Get Special' })
    5) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/cab-easeday.html">…</a> aka getByLabel('6 /').getByRole('link', { name: 'Deal of the Day Enjoy Offer' })
    6) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/hourly-rental-cabs.html">…</a> aka getByLabel('7 /').getByRole('link', { name: 'Hourly Rentals Grab 10% OFF*' })
    7) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/cab-deal.html">…</a> aka getByLabel('8 /').getByRole('link', { name: 'Outstation Cabs Flat 10% OFF' })
    8) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/cabs/airport-transfer/">…</a> aka getByLabel('9 /').getByRole('link', { name: 'Airport Transfers Get Special' })
    9) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/cab-easeday.html">…</a> aka getByLabel('11 /').getByRole('link', { name: 'Deal of the Day Enjoy Offer' })
    10) <a target="_blank" class="_newrofferbx5" href="https://www.easemytrip.com/offers/hourly-rental-cabs.html">…</a> aka getByLabel('12 /').getByRole('link', { name: 'Hourly Rentals Grab 10% OFF*' })
    ...

Call log:
  - waiting for getByRole('link', { name: '30' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
              - textbox "Select Date" [active] [ref=e172] [cursor=pointer]: 29 May 2026
              - generic [ref=e173] [cursor=pointer]: 10:00 AM
            - generic [ref=e174]:
              - generic [ref=e175] [cursor=pointer]: Return Date & Time
              - paragraph [ref=e177] [cursor=pointer]:
                - text: Book a round trip
                - text: to save more
          - generic [ref=e178] [cursor=pointer]: SEARCH
      - link "bus Banner" [ref=e182] [cursor=pointer]:
        - /url: https://www.easemytrip.com/tourism/morocco/morocco.html?utm_source=tourism&utm_campaign=morocco
        - img "bus Banner" [ref=e183]
      - generic [ref=e184]:
        - generic [ref=e185]:
          - generic [ref=e188]: Exclusive Offers
          - generic [ref=e190]:
            - generic [ref=e191]:
              - group "1 / 13" [ref=e192]:
                - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e193] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-easeday.html
                  - generic [ref=e194]:
                    - img "Deal of the Day" [ref=e195]
                    - generic [ref=e197]:
                      - generic [ref=e198]: Enjoy Offer
                      - generic [ref=e199]: Deal of the Day
                  - generic [ref=e200]:
                    - generic [ref=e201]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                    - generic [ref=e202]:
                      - generic [ref=e203]: "Valid till : 30th Jun, 2026"
                      - generic [ref=e205]:
                        - generic [ref=e206]: EASEDAY
                        - img "Copy Code" [ref=e208]
              - group "2 / 13" [ref=e209]:
                - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e210] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                  - generic [ref=e211]:
                    - img "Hourly Rentals" [ref=e212]
                    - generic [ref=e214]:
                      - generic [ref=e215]: Grab 10% OFF* on
                      - generic [ref=e216]: Hourly Rentals
                  - generic [ref=e217]:
                    - generic [ref=e218]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                    - generic [ref=e219]:
                      - generic [ref=e220]: "Valid till : 30th Jun 2026"
                      - generic [ref=e222]:
                        - generic [ref=e223]: EMTHOURLY
                        - img "Copy Code" [ref=e225]
              - group "3 / 13" [ref=e226]:
                - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e227] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-deal.html
                  - generic [ref=e228]:
                    - img "Outstation Cabs" [ref=e229]
                    - generic [ref=e231]:
                      - generic [ref=e232]: Flat 10% OFF* on
                      - generic [ref=e233]: Outstation Cabs
                  - generic [ref=e234]:
                    - generic [ref=e235]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                    - generic [ref=e236]:
                      - generic [ref=e237]: "Valid till : 30th Jun 2026"
                      - generic [ref=e239]:
                        - generic [ref=e240]: EMTCAB
                        - img "Copy Code" [ref=e242]
              - group "4 / 13" [ref=e243]:
                - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e244] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/cabs/airport-transfer/
                  - generic [ref=e245]:
                    - img "Airport Transfers" [ref=e246]
                    - generic [ref=e248]:
                      - generic [ref=e249]: Get Special Offer on
                      - generic [ref=e250]: Airport Transfers
                  - generic [ref=e251]:
                    - generic [ref=e252]: Now book cabs for airport transfers and unlock special offers with us.
                    - generic [ref=e254]: "Valid till : 30th Jun 2026"
              - group "5 / 13" [ref=e255]:
                - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e256] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/offers/partial-payment.html
                  - generic [ref=e257]:
                    - img "Pay Just 15% Now" [ref=e258]
                    - generic [ref=e260]:
                      - generic [ref=e261]: Now Travel Easily
                      - generic [ref=e262]: Pay Just 15% Now
                      - generic [ref=e263]: Rest at Drop-Off
                  - generic [ref=e264]:
                    - generic [ref=e265]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                    - generic [ref=e267]: Book Now
              - group "6 / 13" [ref=e268]:
                - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e269] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-easeday.html
                  - generic [ref=e270]:
                    - img "Deal of the Day" [ref=e271]
                    - generic [ref=e273]:
                      - generic [ref=e274]: Enjoy Offer
                      - generic [ref=e275]: Deal of the Day
                  - generic [ref=e276]:
                    - generic [ref=e277]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                    - generic [ref=e278]:
                      - generic [ref=e279]: "Valid till : 30th Jun, 2026"
                      - generic [ref=e281]:
                        - generic [ref=e282]: EASEDAY
                        - img "Copy Code" [ref=e284]
              - group "7 / 13" [ref=e285]:
                - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e286] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                  - generic [ref=e287]:
                    - img "Hourly Rentals" [ref=e288]
                    - generic [ref=e290]:
                      - generic [ref=e291]: Grab 10% OFF* on
                      - generic [ref=e292]: Hourly Rentals
                  - generic [ref=e293]:
                    - generic [ref=e294]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                    - generic [ref=e295]:
                      - generic [ref=e296]: "Valid till : 30th Jun 2026"
                      - generic [ref=e298]:
                        - generic [ref=e299]: EMTHOURLY
                        - img "Copy Code" [ref=e301]
              - group "8 / 13" [ref=e302]:
                - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e303] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-deal.html
                  - generic [ref=e304]:
                    - img "Outstation Cabs" [ref=e305]
                    - generic [ref=e307]:
                      - generic [ref=e308]: Flat 10% OFF* on
                      - generic [ref=e309]: Outstation Cabs
                  - generic [ref=e310]:
                    - generic [ref=e311]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                    - generic [ref=e312]:
                      - generic [ref=e313]: "Valid till : 30th Jun 2026"
                      - generic [ref=e315]:
                        - generic [ref=e316]: EMTCAB
                        - img "Copy Code" [ref=e318]
              - group "9 / 13" [ref=e319]:
                - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e320] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/cabs/airport-transfer/
                  - generic [ref=e321]:
                    - img "Airport Transfers" [ref=e322]
                    - generic [ref=e324]:
                      - generic [ref=e325]: Get Special Offer on
                      - generic [ref=e326]: Airport Transfers
                  - generic [ref=e327]:
                    - generic [ref=e328]: Now book cabs for airport transfers and unlock special offers with us.
                    - generic [ref=e330]: "Valid till : 30th Jun 2026"
              - group "10 / 13" [ref=e331]:
                - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e332] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/offers/partial-payment.html
                  - generic [ref=e333]:
                    - img "Pay Just 15% Now" [ref=e334]
                    - generic [ref=e336]:
                      - generic [ref=e337]: Now Travel Easily
                      - generic [ref=e338]: Pay Just 15% Now
                      - generic [ref=e339]: Rest at Drop-Off
                  - generic [ref=e340]:
                    - generic [ref=e341]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                    - generic [ref=e343]: Book Now
              - group "11 / 13" [ref=e344]:
                - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e345] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-easeday.html
                  - generic [ref=e346]:
                    - img "Deal of the Day" [ref=e347]
                    - generic [ref=e349]:
                      - generic [ref=e350]: Enjoy Offer
                      - generic [ref=e351]: Deal of the Day
                  - generic [ref=e352]:
                    - generic [ref=e353]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                    - generic [ref=e354]:
                      - generic [ref=e355]: "Valid till : 30th Jun, 2026"
                      - generic [ref=e357]:
                        - generic [ref=e358]: EASEDAY
                        - img "Copy Code" [ref=e360]
              - group "12 / 13" [ref=e361]:
                - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e362] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                  - generic [ref=e363]:
                    - img "Hourly Rentals" [ref=e364]
                    - generic [ref=e366]:
                      - generic [ref=e367]: Grab 10% OFF* on
                      - generic [ref=e368]: Hourly Rentals
                  - generic [ref=e369]:
                    - generic [ref=e370]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                    - generic [ref=e371]:
                      - generic [ref=e372]: "Valid till : 30th Jun 2026"
                      - generic [ref=e374]:
                        - generic [ref=e375]: EMTHOURLY
                        - img "Copy Code" [ref=e377]
              - group "13 / 13" [ref=e378]:
                - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e379] [cursor=pointer]':
                  - /url: https://www.easemytrip.com/offers/cab-deal.html
                  - generic [ref=e380]:
                    - img "Outstation Cabs" [ref=e381]
                    - generic [ref=e383]:
                      - generic [ref=e384]: Flat 10% OFF* on
                      - generic [ref=e385]: Outstation Cabs
                  - generic [ref=e386]:
                    - generic [ref=e387]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                    - generic [ref=e388]:
                      - generic [ref=e389]: "Valid till : 30th Jun 2026"
                      - generic [ref=e391]:
                        - generic [ref=e392]: EMTCAB
                        - img "Copy Code" [ref=e394]
            - button "Next slide" [ref=e395] [cursor=pointer]
            - button "Previous slide" [ref=e396] [cursor=pointer]
        - generic [ref=e399]:
          - generic [ref=e400]:
            - paragraph [ref=e401]: Upto 15% Discount
            - heading "City To City-Outstation Cabs" [level=2] [ref=e402]
            - paragraph [ref=e403]: Enjoy Best Price Guarantee, professional services, timely pick-up & drop-off and more!
          - link "Book Now" [ref=e405] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/outstation-cabs/
          - generic [ref=e406]:
            - generic [ref=e407]:
              - img "Delhi" [ref=e409]
              - generic [ref=e410]:
                - paragraph [ref=e411]: Delhi
                - generic [ref=e412]:
                  - text: To-
                  - link "Agra," [ref=e413] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/delhi-to-agra-cab-booking/
                  - link "Bareilly," [ref=e414] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/delhi-to-bareilly-cab-booking/
                  - link "Dehradun" [ref=e415] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/delhi-to-dehradun-cab-booking/
            - generic [ref=e416]:
              - img "Mumbai" [ref=e418]
              - generic [ref=e419]:
                - paragraph [ref=e420]: Mumbai
                - generic [ref=e421]:
                  - text: To-
                  - link "Shirdi," [ref=e422] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-shirdi-cab-booking/
                  - link "Pune," [ref=e423] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-pune-cab-booking/
                  - link "Lonavala" [ref=e424] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-lonavala-cab-booking/
            - generic [ref=e425]:
              - img "Chennai" [ref=e427]
              - generic [ref=e428]:
                - paragraph [ref=e429]: Chennai
                - generic [ref=e430]:
                  - text: To-
                  - link "Hosur," [ref=e431] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/chennai-to-hosur-cab-booking/
                  - link "Tirupati ," [ref=e432] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/chennai-to-tirupati-cab-booking/
                  - link "Bengaluru" [ref=e433] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/chennai-to-bengaluru-cab-booking/
            - generic [ref=e434]:
              - img "Bengaluru" [ref=e436]
              - generic [ref=e437]:
                - paragraph [ref=e438]: Bengaluru
                - generic [ref=e439]:
                  - text: To-
                  - link "Madikeri," [ref=e440] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/bengaluru-to-madikeri-cab-booking/
                  - link "Tirupati," [ref=e441] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/bengaluru-to-tirupati-cab-booking/
                  - link "Ooty" [ref=e442] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/bengaluru-to-ooty-cab-booking/
            - generic [ref=e443]:
              - img "Agra" [ref=e445]
              - generic [ref=e446]:
                - paragraph [ref=e447]: Agra
                - generic [ref=e448]:
                  - text: To-
                  - link "Delhi," [ref=e449] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/agra-to-delhi-cab-booking/
                  - link "Lucknow," [ref=e450] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/agra-to-lucknow-cab-booking/
                  - link "Jaipur" [ref=e451] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/agra-to-jaipur-cab-booking/
            - generic [ref=e452]:
              - img "rishikesh" [ref=e454]
              - generic [ref=e455]:
                - paragraph [ref=e456]: Rishikesh
                - generic [ref=e457]:
                  - text: To-
                  - link "Delhi," [ref=e458] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/rishikesh-to-delhi-cab-booking/
                  - link "Haridwar," [ref=e459] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/rishikesh-to-haridwar-cab-booking/
                  - link "Nainital" [ref=e460] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/rishikesh-to-nainital-cab-booking/
        - generic [ref=e464]:
          - generic [ref=e465]:
            - paragraph [ref=e466]: Upto 10% Discount
            - heading "Domestic Airport Transfer" [level=2] [ref=e467]
            - paragraph [ref=e468]: Book your guaranteed airport transfer now and enjoy peace of mind with our double refund promise!
            - link "Book Now" [ref=e470] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/airport-transfer/
          - generic [ref=e471]:
            - link "Pune Pune Airport Transfer" [ref=e473] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
              - img "Pune" [ref=e475]
              - paragraph [ref=e477]: Pune Airport Transfer
            - link "Chennai Chennai Airport Transfer" [ref=e479] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
              - img "Chennai" [ref=e481]
              - paragraph [ref=e483]: Chennai Airport Transfer
            - link "Hyderabad Hyderabad Airport Transfer" [ref=e485] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
              - img "Hyderabad" [ref=e487]
              - paragraph [ref=e489]: Hyderabad Airport Transfer
            - link "Delhi Delhi Airport Transfer" [ref=e491] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
              - img "Delhi" [ref=e493]
              - paragraph [ref=e495]: Delhi Airport Transfer
            - link "Goa Goa Airport Transfer" [ref=e497] [cursor=pointer]:
              - /url: " https://www.easemytrip.com/cabs/cabs-from-goa-airport/"
              - img "Goa" [ref=e499]
              - paragraph [ref=e501]: Goa Airport Transfer
            - link "Mumbai Mumbai Airport Transfer" [ref=e503] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
              - img "Mumbai" [ref=e505]
              - paragraph [ref=e507]: Mumbai Airport Transfer
        - generic [ref=e509]:
          - generic [ref=e510]:
            - heading "Flexible Hourly Car Rentals in India" [level=2] [ref=e511]
            - paragraph [ref=e512]: Rent a car by the hour for convenient and affordable travel within major Indian cities. Enjoy the freedom to explore at your own pace.
          - generic [ref=e513]:
            - generic [ref=e515]:
              - generic [ref=e518]:
                - img "Delhi" [ref=e520]
                - generic [ref=e522]:
                  - generic [ref=e523]:
                    - generic [ref=e524]:
                      - strong [ref=e525]: Delhi
                      - paragraph [ref=e526]: Delhi, India
                    - img "copy-clock" [ref=e529]
                  - link "From ₹940 Book red-arrow" [ref=e531] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-delhi/
                    - generic [ref=e532]:
                      - paragraph [ref=e534]: From ₹940
                      - generic [ref=e536]:
                        - text: Book
                        - img "red-arrow" [ref=e537]
              - generic [ref=e540]:
                - img "Hyderabad-car" [ref=e542]
                - generic [ref=e544]:
                  - generic [ref=e545]:
                    - generic [ref=e546]:
                      - strong [ref=e547]: Hyderabad
                      - paragraph [ref=e548]: Andhra Pradesh, India
                    - img "copy-clock" [ref=e551]
                  - link "From ₹1,400 Book red-arrow" [ref=e553] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-hyderabad/
                    - generic [ref=e554]:
                      - paragraph [ref=e556]: From ₹1,400
                      - generic [ref=e558]:
                        - text: Book
                        - img "red-arrow" [ref=e559]
              - generic [ref=e562]:
                - img "Chennai-car" [ref=e564]
                - generic [ref=e566]:
                  - generic [ref=e567]:
                    - generic [ref=e568]:
                      - strong [ref=e569]: Chennai
                      - paragraph [ref=e570]: Tamil Nadu, India
                    - img "copy-clock" [ref=e573]
                  - link "From ₹1,500 Book red-arrow" [ref=e575] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-chennai/
                    - generic [ref=e576]:
                      - paragraph [ref=e578]: From ₹1,500
                      - generic [ref=e580]:
                        - text: Book
                        - img "red-arrow" [ref=e581]
              - generic [ref=e584]:
                - img "Bangaluru-car" [ref=e586]
                - generic [ref=e588]:
                  - generic [ref=e589]:
                    - generic [ref=e590]:
                      - strong [ref=e591]: Bangaluru
                      - paragraph [ref=e592]: Karnataka, India
                    - img "copy-clock" [ref=e595]
                  - link "From ₹1,200 Book red-arrow" [ref=e597] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-bengaluru/
                    - generic [ref=e598]:
                      - paragraph [ref=e600]: From ₹1,200
                      - generic [ref=e602]:
                        - text: Book
                        - img "red-arrow" [ref=e603]
              - generic [ref=e606]:
                - img "kolkata" [ref=e608]
                - generic [ref=e610]:
                  - generic [ref=e611]:
                    - generic [ref=e612]:
                      - strong [ref=e613]: Kolkata
                      - paragraph [ref=e614]: Kolkata, India
                    - img "copy-clock" [ref=e617]
                  - link "From ₹1,100 Book red-arrow" [ref=e619] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-kolkata/
                    - generic [ref=e620]:
                      - paragraph [ref=e622]: From ₹1,100
                      - generic [ref=e624]:
                        - text: Book
                        - img "red-arrow" [ref=e625]
              - generic [ref=e628]:
                - img "Ahmedabad-car" [ref=e630]
                - generic [ref=e632]:
                  - generic [ref=e633]:
                    - generic [ref=e634]:
                      - strong [ref=e635]: Ahmedabad
                      - paragraph [ref=e636]: Ahmedabad, India
                    - img "copy-clock" [ref=e639]
                  - link "From ₹1,250 Book red-arrow" [ref=e641] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-ahmedabad/
                    - generic [ref=e642]:
                      - paragraph [ref=e644]: From ₹1,250
                      - generic [ref=e646]:
                        - text: Book
                        - img "red-arrow" [ref=e647]
              - generic [ref=e650]:
                - img "jaipur-car" [ref=e652]
                - generic [ref=e654]:
                  - generic [ref=e655]:
                    - generic [ref=e656]:
                      - strong [ref=e657]: Jaipur
                      - paragraph [ref=e658]: Jaipur, India
                    - img "copy-clock" [ref=e661]
                  - link "From ₹1,000 Book red-arrow" [ref=e663] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-jaipur/
                    - generic [ref=e664]:
                      - paragraph [ref=e666]: From ₹1,000
                      - generic [ref=e668]:
                        - text: Book
                        - img "red-arrow" [ref=e669]
              - generic [ref=e672]:
                - img "varansi-car" [ref=e674]
                - generic [ref=e676]:
                  - generic [ref=e677]:
                    - generic [ref=e678]:
                      - strong [ref=e679]: Varanasi
                      - paragraph [ref=e680]: Uttar Pradesh, India
                    - img "copy-clock" [ref=e683]
                  - link "From ₹1,260 Book red-arrow" [ref=e685] [cursor=pointer]:
                    - /url: https://www.easemytrip.com/cabs/car-rental-varanasi/
                    - generic [ref=e686]:
                      - paragraph [ref=e688]: From ₹1,260
                      - generic [ref=e690]:
                        - text: Book
                        - img "red-arrow" [ref=e691]
            - generic:
              - button [ref=e692] [cursor=pointer]
              - button [ref=e693] [cursor=pointer]
        - generic [ref=e695]:
          - generic [ref=e696]:
            - heading "Seamless Overseas Airport Transfers" [level=2] [ref=e697]
            - paragraph [ref=e698]: Heading to an international destination? Pre-book your Overseas Airport Transfer and enjoy seamless rides from the airport to your hotel or any location in the city
          - generic [ref=e699]:
            - generic [ref=e701]:
              - link "landon London Airport Transfer" [ref=e704] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/london-heathrow-airport/
                - generic [ref=e705]:
                  - img "landon" [ref=e707]
                  - generic [ref=e709]: London Airport Transfer
              - link "Singapore Singapore Airport Transfer" [ref=e713] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/changi-international-airport/
                - img "Singapore" [ref=e715]
                - generic [ref=e717]: Singapore Airport Transfer
              - link "Dubai Dubai Airport Transfer" [ref=e721] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/dubai-airport/
                - img "Dubai" [ref=e723]
                - generic [ref=e725]: Dubai Airport Transfer
              - link "Bangkok Airport Bangkok Airport Transfer" [ref=e729] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/bangkok-suvarnabhumi-airport/
                - img "Bangkok Airport" [ref=e731]
                - generic [ref=e733]: Bangkok Airport Transfer
              - link "Abu Dhabi Abu Dhabi Ariport Transfer" [ref=e737] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/abu-dhabi-international-airport/
                - img "Abu Dhabi" [ref=e739]
                - generic [ref=e741]: Abu Dhabi Ariport Transfer
              - link "Kuala Lumpur Kuala Lumpur Airport Transfer" [ref=e745] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/kuala-lumpur-international-airport/
                - img "Kuala Lumpur" [ref=e747]
                - generic [ref=e749]: Kuala Lumpur Airport Transfer
              - link "Almaty Almaty Airport Transfer" [ref=e753] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/almaty-international-airport/
                - img "Almaty" [ref=e755]
                - generic [ref=e757]: Almaty Airport Transfer
              - link "Sharjah Sharjah Airport Transfer" [ref=e761] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/sharjah-international-airport
                - img "Sharjah" [ref=e763]
                - generic [ref=e765]: Sharjah Airport Transfer
              - link "Bali Bali Ngurah Rai Airport Transfer" [ref=e769] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/ngurah-rai-airport
                - img "Bali" [ref=e771]
                - generic [ref=e773]: Bali Ngurah Rai Airport Transfer
              - link "melbourne.t Melbourne Airport Transfer" [ref=e777] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/tullamarine-airport/
                - img "melbourne.t" [ref=e779]
                - generic [ref=e781]: Melbourne Airport Transfer
            - generic:
              - button [ref=e782] [cursor=pointer]
              - button [ref=e783] [cursor=pointer]
        - generic [ref=e785]:
          - heading "Benefits To Book Cab With Us" [level=2] [ref=e786]
          - generic [ref=e787]:
            - generic [ref=e788]:
              - img [ref=e790]
              - generic [ref=e791]:
                - paragraph [ref=e792]: 10,000+ Routes Covered
                - paragraph [ref=e793]: We ensure that you can travel to almost any city to city ride seamlessly across India.
            - generic [ref=e794]:
              - img [ref=e796]
              - generic [ref=e797]:
                - paragraph [ref=e798]: 150+ Countries Wordwide
                - paragraph [ref=e799]: No matter where you travel, EaseMyTrip provides reliable cab services globally.
            - generic [ref=e800]:
              - img [ref=e802]
              - generic [ref=e803]:
                - paragraph [ref=e804]: 100% Full Refund Policy
                - paragraph [ref=e805]: We offer free cancellation on cab bookings in select cases for your convenience.
            - generic [ref=e806]:
              - img [ref=e808]
              - generic [ref=e809]:
                - paragraph [ref=e810]: 24/7 Support
                - paragraph [ref=e811]: Our dedicated support team is available around the clock to assist you
        - generic [ref=e815]:
          - generic [ref=e816]:
            - generic [ref=e817]:
              - heading "Ride More, Pay Less! Save Up To 10% On Your Next Cab Booking." [level=2] [ref=e818]
              - paragraph [ref=e819]: Travel affordably with exclusive savings on all cab bookings.
              - paragraph [ref=e820]:
                - strong [ref=e821]: "Use Code : EMTCAB"
            - link "Book Now" [ref=e823] [cursor=pointer]:
              - /url: https://www.easemytrip.com/offers/cab-deal.html
          - img "blue-img" [ref=e825]
        - generic [ref=e828]:
          - heading "Hassle-Free Cab Booking with EaseMyTrip" [level=2] [ref=e829]
          - paragraph [ref=e830]: Are you tired of the never-ending struggle to book a cab online, especially during unfavorable weather conditions or in emergency situations? Look no further! EaseMyTrip is here to provide you with a seamless and convenient solution for all your cab booking needs. As a customer-centric company, we strive to deliver the best services to our travellers, ensuring a stress-free journey every time.
          - heading "Unmatched Variety of Cabs and Discounts" [level=3] [ref=e831]
          - paragraph [ref=e832]: At EaseMyTrip, we believe in providing our customers with a wide selection of cab options to cater to their diverse needs. Our extensive network consists of 4000+ cab operators through different vendors, ensuring you always have a reliable and comfortable mode of transportation available. Choose from a range of categories, including Hatchbacks, sedans, SUVs, and more, depending on your preferences and group size.
          - paragraph [ref=e833]: Moreover, we understand the value of saving money while traveling. That's why EaseMyTrip offers discounted rates on taxi services. By booking through our platform, you can enjoy cost-effective cab rides without compromising on quality and reliability.
          - link "Read More" [ref=e835] [cursor=pointer]:
            - /url: javascript:void(0)
        - generic [ref=e838]:
          - img [ref=e839]
          - generic [ref=e840]:
            - paragraph [ref=e841]: Hassle Free. 24X7 on-trip assistance
            - paragraph [ref=e842]:
              - img [ref=e844]
              - text: 011 - 43131313, 43030303
            - paragraph [ref=e845]:
              - img [ref=e847]
              - text: Care@easemytrip.com
        - generic [ref=e849]:
          - heading "Frequently Asked Questions" [level=3] [ref=e851]
          - generic [ref=e852]:
            - generic [ref=e854] [cursor=pointer]: How can I Book a Cab from EaseMyTrip?
            - generic [ref=e856] [cursor=pointer]: What Car Categories Do You Provide?
            - generic [ref=e858] [cursor=pointer]: Do you Offer Multiple Pickups Or Drops?
            - generic [ref=e860] [cursor=pointer]: Is There any Convenience Charge on Cab Bookings made via the Web/App?
            - generic [ref=e862] [cursor=pointer]: What should I Do If I have to Carry a Lot of Luggage during the Journey?
            - generic [ref=e864] [cursor=pointer]: How can I Find the Best Cab Booking Offers & Deals?
      - generic [ref=e866]:
        - heading "Popular Cab Services" [level=4] [ref=e867]
        - generic [ref=e868]:
          - button "Airport Taxi" [ref=e869] [cursor=pointer]
          - button "Hourly Car Rental" [ref=e870] [cursor=pointer]
          - button "Outstation Taxi" [ref=e871] [cursor=pointer]
          - button "Service Taxi" [ref=e872] [cursor=pointer]
        - generic [ref=e873]:
          - generic [ref=e874]:
            - link "Bengaluru" [ref=e876] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-bengaluru-airport/
              - generic [ref=e877]: Bengaluru
            - link "Delhi" [ref=e879] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
              - generic [ref=e880]: Delhi
            - link "Mumbai" [ref=e882] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
              - generic [ref=e883]: Mumbai
            - link "Hyderabad" [ref=e885] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
              - generic [ref=e886]: Hyderabad
          - generic [ref=e887]:
            - link "Chennai" [ref=e889] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
              - generic [ref=e890]: Chennai
            - link "Bhubaneswar" [ref=e892] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-bhubaneswar-airport/
              - generic [ref=e893]: Bhubaneswar
            - link "Goa" [ref=e895] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-goa-airport/
              - generic [ref=e896]: Goa
            - link "Pune" [ref=e898] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
              - generic [ref=e899]: Pune
          - generic [ref=e900]:
            - link "Cochin" [ref=e902] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-cochin-airport/
              - generic [ref=e903]: Cochin
            - link "Kolkata" [ref=e905] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-kolkata-airport/
              - generic [ref=e906]: Kolkata
            - link "Amritsar" [ref=e908] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-amritsar-airport/
              - generic [ref=e909]: Amritsar
            - link "Jaipur" [ref=e911] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/cabs-from-jaipur-airport/
              - generic [ref=e912]: Jaipur
    - generic [ref=e914]:
      - generic [ref=e917]:
        - generic [ref=e918]:
          - list [ref=e920]:
            - button "OUR OFFERINGS" [ref=e921] [cursor=pointer]
            - button "QUICK LINKS" [ref=e922] [cursor=pointer]
            - button "POPULAR DESTINATION" [ref=e923] [cursor=pointer]
            - button "INTERNATIONAL DESTINATION" [ref=e924] [cursor=pointer]
            - button "POPULAR AIRLINE" [ref=e925] [cursor=pointer]
            - button "CONNECT WITH US" [ref=e926] [cursor=pointer]
            - button "OFFERS" [ref=e927] [cursor=pointer]
            - button "EMT INSIGHTS" [ref=e928] [cursor=pointer]
            - button "MEDIA" [ref=e929] [cursor=pointer]
            - link "INVESTOR RELATIONS" [ref=e930] [cursor=pointer]:
              - /url: https://www.easemytrip.com/investor-relations.html
            - link "CURRENT OPENINGS" [ref=e931] [cursor=pointer]:
              - /url: https://www.easemytrip.com/career.html
          - generic [ref=e933]:
            - paragraph [ref=e934]: Make your travel easy with a wide range of products and services.
            - list [ref=e936]:
              - listitem [ref=e937]:
                - link "Flight" [ref=e938] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/flights/
              - listitem [ref=e939]:
                - link "Hotels" [ref=e940] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/hotels/
              - listitem [ref=e941]:
                - link "Trains" [ref=e942] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/railways/
              - listitem [ref=e943]:
                - link "Holidays" [ref=e944] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/holidays/
              - listitem [ref=e945]:
                - link "Bus" [ref=e946] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/bus/
              - listitem [ref=e947]:
                - link "Flight Status" [ref=e948] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/flights/flight-status/
              - listitem [ref=e949]:
                - link "Cabs" [ref=e950] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/
              - listitem [ref=e951]:
                - link "Airlines" [ref=e952] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/directory/airlines.html
              - listitem [ref=e953]:
                - link "Airports" [ref=e954] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/directory/airports-in-india.html
              - listitem [ref=e955]:
                - link "Travel Guides" [ref=e956] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/travel-guides.html
              - listitem [ref=e957]:
                - link "Check PNR Status" [ref=e958] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/railways/pnr-status/
              - listitem [ref=e959]:
                - link "EMT PRO" [ref=e960] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/emtpro
              - listitem [ref=e961]:
                - link "Activities" [ref=e962] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/activities/
              - listitem [ref=e963]:
                - link "Travel Updates" [ref=e964] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/travel-updates.html
              - listitem [ref=e965]:
                - link "Corporate travel" [ref=e966] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/corporate
              - listitem [ref=e967]:
                - link "Blog" [ref=e968] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/blog/
              - listitem [ref=e969]:
                - link "Flight Check-in" [ref=e970] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/flights/web-check-in/
              - listitem [ref=e971]:
                - link "VIP Cabs" [ref=e972] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/bookvipcabs.html
        - generic [ref=e973]:
          - generic [ref=e974]:
            - img "EaseMyTrip.com" [ref=e976]
            - paragraph [ref=e978]: EaseMyTrip offers 'End to End' travel solutions including air tickets for more than 400 international and domestic airlines, hotel bookings for nearly 1 million hotels in India and abroad, cab booking with 4000+ cab operators, bus tickets with 2000+ bus operators, and railway tickets in India for all major cities.
          - generic [ref=e979]:
            - generic [ref=e980]: DOWNLOAD EASEMYTRIP APP
            - generic [ref=e982]:
              - link "Download on Android" [ref=e984] [cursor=pointer]:
                - /url: //play.google.com/store/apps/details?id=com.easemytrip.android
                - img "Download on Android" [ref=e985]
              - link "Download on IOS" [ref=e987] [cursor=pointer]:
                - /url: https://itunes.apple.com/in/app/easemytrip-flight-booking/id1053030595?mt=8
                - img "Download on IOS" [ref=e988]
          - generic [ref=e989]:
            - generic [ref=e990]: SCAN QR CODE
            - img [ref=e994]
      - generic [ref=e995]:
        - generic [ref=e996]: Copyright © 2026 EaseMyTrip
        - img [ref=e998]
  - generic [ref=e999]:
    - generic [ref=e1000]:
      - generic "Prev":
        - generic: Prev
      - generic "Next" [ref=e1001]:
        - generic [ref=e1002]: Next
      - generic [ref=e1003]: May 2026
    - table [ref=e1004]:
      - rowgroup [ref=e1005]:
        - row "Su Mo Tu We Th Fr Sa" [ref=e1006]:
          - columnheader "Su" [ref=e1007]
          - columnheader "Mo" [ref=e1008]
          - columnheader "Tu" [ref=e1009]
          - columnheader "We" [ref=e1010]
          - columnheader "Th" [ref=e1011]
          - columnheader "Fr" [ref=e1012]
          - columnheader "Sa" [ref=e1013]
      - rowgroup [ref=e1014]:
        - row "1 2" [ref=e1015]:
          - cell
          - cell
          - cell
          - cell
          - cell
          - cell "1":
            - generic: "1"
          - cell "2":
            - generic: "2"
        - row "3 4 5 6 7 8 9" [ref=e1016]:
          - cell "3":
            - generic: "3"
          - cell "4":
            - generic: "4"
          - cell "5":
            - generic: "5"
          - cell "6":
            - generic: "6"
          - cell "7":
            - generic: "7"
          - cell "8":
            - generic: "8"
          - cell "9":
            - generic: "9"
        - row "10 11 12 13 14 15 16" [ref=e1017]:
          - cell "10":
            - generic: "10"
          - cell "11":
            - generic: "11"
          - cell "12":
            - generic: "12"
          - cell "13":
            - generic: "13"
          - cell "14":
            - generic: "14"
          - cell "15":
            - generic: "15"
          - cell "16":
            - generic: "16"
        - row "17 18 19 20 21 22 23" [ref=e1018]:
          - cell "17":
            - generic: "17"
          - cell "18":
            - generic: "18"
          - cell "19":
            - generic: "19"
          - cell "20":
            - generic: "20"
          - cell "21":
            - generic: "21"
          - cell "22":
            - generic: "22"
          - cell "23":
            - generic: "23"
        - row "24 25 26 27 28 29 30" [ref=e1019]:
          - cell "24":
            - generic: "24"
          - cell "25":
            - generic: "25"
          - cell "26":
            - generic: "26"
          - cell "27" [ref=e1020]:
            - link "27" [ref=e1021] [cursor=pointer]:
              - /url: "#"
          - cell "28" [ref=e1022]:
            - link "28" [ref=e1023] [cursor=pointer]:
              - /url: "#"
          - cell "29" [ref=e1024]:
            - link "29" [ref=e1025] [cursor=pointer]:
              - /url: "#"
          - cell "30" [ref=e1026]:
            - link "30" [ref=e1027] [cursor=pointer]:
              - /url: "#"
        - row "31" [ref=e1028]:
          - cell "31" [ref=e1029]:
            - link "31" [ref=e1030] [cursor=pointer]:
              - /url: "#"
          - cell
          - cell
          - cell
          - cell
          - cell
          - cell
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
  35 |     this.datepickerDiv      = page.getByRole('link', { name: '30' });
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
  66 |     await this.toInput.pressSequentially(location);
  67 |     await this.autoSuggestion.click();
  68 |   }
  69 | 
  70 |   async selectDate(day: string): Promise<void> {
  71 |     await this.pickupCalendar.click();
> 72 |     await this.datepickerDiv.click();
     |                              ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: '30' }) resolved to 12 elements:
  73 |     await this.hoursList.click();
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