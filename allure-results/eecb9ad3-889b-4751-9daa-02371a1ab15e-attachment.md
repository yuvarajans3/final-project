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
  - waiting for getByPlaceholder('To').first()
    - locator resolved to <input type="text" autofocus="" placeholder="To" autocomplete="off" id="a_ToSector_show" class="srctinput autoFlll" onkeyup="AddautosuggClassForDestination()"/>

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
        - generic [ref=e156] [cursor=pointer]:
          - generic [ref=e157]:
            - generic [ref=e158]: From
            - generic [ref=e159]: Enter Pick-up Location
          - generic [ref=e160]:
            - textbox [active] [ref=e163]: delhi
            - list [ref=e165]:
              - listitem [ref=e166]:
                - generic [ref=e170]: delhi
              - listitem [ref=e171]:
                - generic [ref=e174]:
                  - generic [ref=e175]: delhi cantonment
                  - generic [ref=e176]: new delhi, new delhi, delhi
              - listitem [ref=e177]:
                - generic [ref=e180]:
                  - generic [ref=e181]: delhi darbar
                  - generic [ref=e182]: colaba causeway
              - listitem [ref=e183]:
                - generic [ref=e186]:
                  - generic [ref=e187]: delhi university area
                  - generic [ref=e188]: central delhi, new delhi, delhi
              - listitem [ref=e189]:
                - generic [ref=e192]:
                  - generic [ref=e193]: delhi public school - south
                  - generic [ref=e194]: 11th, k m , kanakpura road (behind metro)
              - listitem [ref=e195]:
                - generic [ref=e198]:
                  - generic [ref=e199]: delhi darbar
                  - generic [ref=e200]: shop no 4 & 5, shivshakti complex
              - listitem [ref=e201]:
                - generic [ref=e204]:
                  - generic [ref=e205]: delhi highway
                  - generic [ref=e206]: chennai, chennai, tamil nadu
              - listitem [ref=e207]:
                - generic [ref=e210]:
                  - generic [ref=e211]: delhi highway
                  - generic [ref=e212]: casa major road
              - listitem [ref=e213]:
                - generic [ref=e216]:
                  - generic [ref=e217]: delhiwalle
                  - generic [ref=e218]: bengaluru urban, bengaluru, karnataka
              - listitem [ref=e219]:
                - generic [ref=e222]:
                  - generic [ref=e223]: madhu vihar mkt
                  - generic [ref=e224]: east delhi, new delhi, delhi
              - listitem [ref=e225]:
                - generic [ref=e228]:
                  - generic [ref=e229]: connaught place
                  - generic [ref=e230]: new delhi
              - listitem [ref=e231]:
                - generic [ref=e234]:
                  - generic [ref=e235]: constitution house
                  - generic [ref=e236]: central delhi
              - listitem [ref=e237]:
                - generic [ref=e240]:
                  - generic [ref=e241]: eastern court
                  - generic [ref=e242]: central delhi
              - listitem [ref=e243]:
                - generic [ref=e246]:
                  - generic [ref=e247]: election commission
                  - generic [ref=e248]: central delhi
              - listitem [ref=e249]:
                - generic [ref=e252]:
                  - generic [ref=e253]: janpath
                  - generic [ref=e254]: central delhi
              - listitem [ref=e255]:
                - generic [ref=e258]:
                  - generic [ref=e259]: krishi bhawan
                  - generic [ref=e260]: central delhi
              - listitem [ref=e261]:
                - generic [ref=e264]:
                  - generic [ref=e265]: lady harding medical college
                  - generic [ref=e266]: central delhi
              - listitem [ref=e267]:
                - generic [ref=e270]:
                  - generic [ref=e271]: laxminarain mandir
                  - generic [ref=e272]: central delhi
              - listitem [ref=e273]:
                - generic [ref=e276]:
                  - generic [ref=e277]: new delhi g p o
                  - generic [ref=e278]: central delhi
              - listitem [ref=e279]:
                - generic [ref=e282]:
                  - generic [ref=e283]: north avenue
                  - generic [ref=e284]: central delhi
              - listitem [ref=e285]:
                - generic [ref=e288]:
                  - generic [ref=e289]: delhi high court
                  - generic [ref=e290]: central delhi
              - listitem [ref=e291]:
                - generic [ref=e294]:
                  - generic [ref=e295]: delhi cloth mills
                  - generic [ref=e296]: central delhi
              - listitem [ref=e297]:
                - generic [ref=e300]:
                  - generic [ref=e301]: delhi g p o
                  - generic [ref=e302]: central delhi
              - listitem [ref=e303]:
                - generic [ref=e306]:
                  - generic [ref=e307]: delhi sadar bazar
                  - generic [ref=e308]: central delhi
              - listitem [ref=e309]:
                - generic [ref=e312]:
                  - generic [ref=e313]: delhi university
                  - generic [ref=e314]: north delhi
              - listitem [ref=e315]:
                - generic [ref=e318]:
                  - generic [ref=e319]: alwar delhi gate
                  - generic [ref=e320]: alwar
              - listitem [ref=e321]:
                - generic [ref=e324]:
                  - generic [ref=e325]: delhi gala
                  - generic [ref=e326]: ahmedabad
              - listitem [ref=e327]:
                - generic [ref=e330]:
                  - generic [ref=e331]: delhigate
                  - generic [ref=e332]: banaskantha
              - listitem [ref=e333]:
                - generic [ref=e336]:
                  - generic [ref=e337]: delhi international baggage reclaim
                  - generic [ref=e338]: new delhi
        - generic [ref=e341] [cursor=pointer]:
          - generic [ref=e342]: To
          - generic [ref=e343]: Enter Drop Location
        - generic [ref=e344]:
          - generic [ref=e345]:
            - generic [ref=e346] [cursor=pointer]: Pick-Up Date & Time
            - textbox "Select Date" [ref=e350] [cursor=pointer]: 20 May 2026
            - generic [ref=e351] [cursor=pointer]: 10:00 AM
          - generic [ref=e352]:
            - generic [ref=e353] [cursor=pointer]: Return Date & Time
            - paragraph [ref=e355] [cursor=pointer]:
              - text: Book a round trip
              - text: to save more
        - generic [ref=e356] [cursor=pointer]: SEARCH
    - link "bus Banner" [ref=e360] [cursor=pointer]:
      - /url: https://www.easemytrip.com/tourism/morocco/morocco.html?utm_source=tourism&utm_campaign=morocco
      - img "bus Banner" [ref=e361]
    - generic [ref=e362]:
      - generic [ref=e363]:
        - generic [ref=e366]: Exclusive Offers
        - generic [ref=e368]:
          - generic [ref=e369]:
            - group "1 / 13" [ref=e370]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e371] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e372]:
                  - img "Deal of the Day" [ref=e373]
                  - generic [ref=e375]:
                    - generic [ref=e376]: Enjoy Offer
                    - generic [ref=e377]: Deal of the Day
                - generic [ref=e378]:
                  - generic [ref=e379]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e380]:
                    - generic [ref=e381]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e383]:
                      - generic [ref=e384]: EASEDAY
                      - img "Copy Code" [ref=e386]
            - group "2 / 13" [ref=e387]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e388] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e389]:
                  - img "Hourly Rentals" [ref=e390]
                  - generic [ref=e392]:
                    - generic [ref=e393]: Grab 10% OFF* on
                    - generic [ref=e394]: Hourly Rentals
                - generic [ref=e395]:
                  - generic [ref=e396]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e397]:
                    - generic [ref=e398]: "Valid till : 30th Jun 2026"
                    - generic [ref=e400]:
                      - generic [ref=e401]: EMTHOURLY
                      - img "Copy Code" [ref=e403]
            - group "3 / 13" [ref=e404]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e405] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e406]:
                  - img "Outstation Cabs" [ref=e407]
                  - generic [ref=e409]:
                    - generic [ref=e410]: Flat 10% OFF* on
                    - generic [ref=e411]: Outstation Cabs
                - generic [ref=e412]:
                  - generic [ref=e413]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e414]:
                    - generic [ref=e415]: "Valid till : 30th Jun 2026"
                    - generic [ref=e417]:
                      - generic [ref=e418]: EMTCAB
                      - img "Copy Code" [ref=e420]
            - group "4 / 13" [ref=e421]:
              - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e422] [cursor=pointer]':
                - /url: https://www.easemytrip.com/cabs/airport-transfer/
                - generic [ref=e423]:
                  - img "Airport Transfers" [ref=e424]
                  - generic [ref=e426]:
                    - generic [ref=e427]: Get Special Offer on
                    - generic [ref=e428]: Airport Transfers
                - generic [ref=e429]:
                  - generic [ref=e430]: Now book cabs for airport transfers and unlock special offers with us.
                  - generic [ref=e432]: "Valid till : 30th Jun 2026"
            - group "5 / 13" [ref=e433]:
              - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e434] [cursor=pointer]:
                - /url: https://www.easemytrip.com/offers/partial-payment.html
                - generic [ref=e435]:
                  - img "Pay Just 15% Now" [ref=e436]
                  - generic [ref=e438]:
                    - generic [ref=e439]: Now Travel Easily
                    - generic [ref=e440]: Pay Just 15% Now
                    - generic [ref=e441]: Rest at Drop-Off
                - generic [ref=e442]:
                  - generic [ref=e443]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                  - generic [ref=e445]: Book Now
            - group "6 / 13" [ref=e446]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e447] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e448]:
                  - img "Deal of the Day" [ref=e449]
                  - generic [ref=e451]:
                    - generic [ref=e452]: Enjoy Offer
                    - generic [ref=e453]: Deal of the Day
                - generic [ref=e454]:
                  - generic [ref=e455]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e456]:
                    - generic [ref=e457]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e459]:
                      - generic [ref=e460]: EASEDAY
                      - img "Copy Code" [ref=e462]
            - group "7 / 13" [ref=e463]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e464] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e465]:
                  - img "Hourly Rentals" [ref=e466]
                  - generic [ref=e468]:
                    - generic [ref=e469]: Grab 10% OFF* on
                    - generic [ref=e470]: Hourly Rentals
                - generic [ref=e471]:
                  - generic [ref=e472]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e473]:
                    - generic [ref=e474]: "Valid till : 30th Jun 2026"
                    - generic [ref=e476]:
                      - generic [ref=e477]: EMTHOURLY
                      - img "Copy Code" [ref=e479]
            - group "8 / 13" [ref=e480]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e481] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e482]:
                  - img "Outstation Cabs" [ref=e483]
                  - generic [ref=e485]:
                    - generic [ref=e486]: Flat 10% OFF* on
                    - generic [ref=e487]: Outstation Cabs
                - generic [ref=e488]:
                  - generic [ref=e489]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e490]:
                    - generic [ref=e491]: "Valid till : 30th Jun 2026"
                    - generic [ref=e493]:
                      - generic [ref=e494]: EMTCAB
                      - img "Copy Code" [ref=e496]
            - group "9 / 13" [ref=e497]:
              - 'link "Airport Transfers Get Special Offer on Airport Transfers Now book cabs for airport transfers and unlock special offers with us. Valid till : 30th Jun 2026" [ref=e498] [cursor=pointer]':
                - /url: https://www.easemytrip.com/cabs/airport-transfer/
                - generic [ref=e499]:
                  - img "Airport Transfers" [ref=e500]
                  - generic [ref=e502]:
                    - generic [ref=e503]: Get Special Offer on
                    - generic [ref=e504]: Airport Transfers
                - generic [ref=e505]:
                  - generic [ref=e506]: Now book cabs for airport transfers and unlock special offers with us.
                  - generic [ref=e508]: "Valid till : 30th Jun 2026"
            - group "10 / 13" [ref=e509]:
              - link "Pay Just 15% Now Now Travel Easily Pay Just 15% Now Rest at Drop-Off Enjoy Cab Booking by Paying 15% and Rest to Driver Book Now" [ref=e510] [cursor=pointer]:
                - /url: https://www.easemytrip.com/offers/partial-payment.html
                - generic [ref=e511]:
                  - img "Pay Just 15% Now" [ref=e512]
                  - generic [ref=e514]:
                    - generic [ref=e515]: Now Travel Easily
                    - generic [ref=e516]: Pay Just 15% Now
                    - generic [ref=e517]: Rest at Drop-Off
                - generic [ref=e518]:
                  - generic [ref=e519]: Enjoy Cab Booking by Paying 15% and Rest to Driver
                  - generic [ref=e521]: Book Now
            - group "11 / 13" [ref=e522]:
              - 'link "Deal of the Day Enjoy Offer Deal of the Day Enjoy Exciting Deals on Cab Bookings with EaseMyTrip Valid till : 30th Jun, 2026 EASEDAY Copy Code" [ref=e523] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-easeday.html
                - generic [ref=e524]:
                  - img "Deal of the Day" [ref=e525]
                  - generic [ref=e527]:
                    - generic [ref=e528]: Enjoy Offer
                    - generic [ref=e529]: Deal of the Day
                - generic [ref=e530]:
                  - generic [ref=e531]: Enjoy Exciting Deals on Cab Bookings with EaseMyTrip
                  - generic [ref=e532]:
                    - generic [ref=e533]: "Valid till : 30th Jun, 2026"
                    - generic [ref=e535]:
                      - generic [ref=e536]: EASEDAY
                      - img "Copy Code" [ref=e538]
            - group "12 / 13" [ref=e539]:
              - 'link "Hourly Rentals Grab 10% OFF* on Hourly Rentals Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip Valid till : 30th Jun 2026 EMTHOURLY Copy Code" [ref=e540] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/hourly-rental-cabs.html
                - generic [ref=e541]:
                  - img "Hourly Rentals" [ref=e542]
                  - generic [ref=e544]:
                    - generic [ref=e545]: Grab 10% OFF* on
                    - generic [ref=e546]: Hourly Rentals
                - generic [ref=e547]:
                  - generic [ref=e548]: Get up to Rs. 900 OFF on Hourly Rental Cab Bookings with EaseMyTrip
                  - generic [ref=e549]:
                    - generic [ref=e550]: "Valid till : 30th Jun 2026"
                    - generic [ref=e552]:
                      - generic [ref=e553]: EMTHOURLY
                      - img "Copy Code" [ref=e555]
            - group "13 / 13" [ref=e556]:
              - 'link "Outstation Cabs Flat 10% OFF* on Outstation Cabs Get flat 10% OFF* on ride with outstation one way or round trip cab bookings Valid till : 30th Jun 2026 EMTCAB Copy Code" [ref=e557] [cursor=pointer]':
                - /url: https://www.easemytrip.com/offers/cab-deal.html
                - generic [ref=e558]:
                  - img "Outstation Cabs" [ref=e559]
                  - generic [ref=e561]:
                    - generic [ref=e562]: Flat 10% OFF* on
                    - generic [ref=e563]: Outstation Cabs
                - generic [ref=e564]:
                  - generic [ref=e565]: Get flat 10% OFF* on ride with outstation one way or round trip cab bookings
                  - generic [ref=e566]:
                    - generic [ref=e567]: "Valid till : 30th Jun 2026"
                    - generic [ref=e569]:
                      - generic [ref=e570]: EMTCAB
                      - img "Copy Code" [ref=e572]
          - button "Next slide" [ref=e573] [cursor=pointer]
          - button "Previous slide" [ref=e574] [cursor=pointer]
      - generic [ref=e577]:
        - generic [ref=e578]:
          - paragraph [ref=e579]: Upto 15% Discount
          - heading "City To City-Outstation Cabs" [level=2] [ref=e580]
          - paragraph [ref=e581]: Enjoy Best Price Guarantee, professional services, timely pick-up & drop-off and more!
        - link "Book Now" [ref=e583] [cursor=pointer]:
          - /url: https://www.easemytrip.com/cabs/outstation-cabs/
        - generic [ref=e584]:
          - generic [ref=e585]:
            - img "Delhi" [ref=e587]
            - generic [ref=e588]:
              - paragraph [ref=e589]: Delhi
              - generic [ref=e590]:
                - text: To-
                - link "Agra," [ref=e591] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-agra-cab-booking/
                - link "Bareilly," [ref=e592] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-bareilly-cab-booking/
                - link "Dehradun" [ref=e593] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/delhi-to-dehradun-cab-booking/
          - generic [ref=e594]:
            - img "Mumbai" [ref=e596]
            - generic [ref=e597]:
              - paragraph [ref=e598]: Mumbai
              - generic [ref=e599]:
                - text: To-
                - link "Shirdi," [ref=e600] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-shirdi-cab-booking/
                - link "Pune," [ref=e601] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-pune-cab-booking/
                - link "Lonavala" [ref=e602] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/navi-mumbai-to-lonavala-cab-booking/
          - generic [ref=e603]:
            - img "Chennai" [ref=e605]
            - generic [ref=e606]:
              - paragraph [ref=e607]: Chennai
              - generic [ref=e608]:
                - text: To-
                - link "Hosur," [ref=e609] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-hosur-cab-booking/
                - link "Tirupati ," [ref=e610] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-tirupati-cab-booking/
                - link "Bengaluru" [ref=e611] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/chennai-to-bengaluru-cab-booking/
          - generic [ref=e612]:
            - img "Bengaluru" [ref=e614]
            - generic [ref=e615]:
              - paragraph [ref=e616]: Bengaluru
              - generic [ref=e617]:
                - text: To-
                - link "Madikeri," [ref=e618] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-madikeri-cab-booking/
                - link "Tirupati," [ref=e619] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-tirupati-cab-booking/
                - link "Ooty" [ref=e620] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/bengaluru-to-ooty-cab-booking/
          - generic [ref=e621]:
            - img "Agra" [ref=e623]
            - generic [ref=e624]:
              - paragraph [ref=e625]: Agra
              - generic [ref=e626]:
                - text: To-
                - link "Delhi," [ref=e627] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-delhi-cab-booking/
                - link "Lucknow," [ref=e628] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-lucknow-cab-booking/
                - link "Jaipur" [ref=e629] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/agra-to-jaipur-cab-booking/
          - generic [ref=e630]:
            - img "rishikesh" [ref=e632]
            - generic [ref=e633]:
              - paragraph [ref=e634]: Rishikesh
              - generic [ref=e635]:
                - text: To-
                - link "Delhi," [ref=e636] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-delhi-cab-booking/
                - link "Haridwar," [ref=e637] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-haridwar-cab-booking/
                - link "Nainital" [ref=e638] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/rishikesh-to-nainital-cab-booking/
      - generic [ref=e642]:
        - generic [ref=e643]:
          - paragraph [ref=e644]: Upto 10% Discount
          - heading "Domestic Airport Transfer" [level=2] [ref=e645]
          - paragraph [ref=e646]: Book your guaranteed airport transfer now and enjoy peace of mind with our double refund promise!
          - link "Book Now" [ref=e648] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/airport-transfer/
        - generic [ref=e649]:
          - link "Pune Pune Airport Transfer" [ref=e651] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
            - img "Pune" [ref=e653]
            - paragraph [ref=e655]: Pune Airport Transfer
          - link "Chennai Chennai Airport Transfer" [ref=e657] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
            - img "Chennai" [ref=e659]
            - paragraph [ref=e661]: Chennai Airport Transfer
          - link "Hyderabad Hyderabad Airport Transfer" [ref=e663] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
            - img "Hyderabad" [ref=e665]
            - paragraph [ref=e667]: Hyderabad Airport Transfer
          - link "Delhi Delhi Airport Transfer" [ref=e669] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
            - img "Delhi" [ref=e671]
            - paragraph [ref=e673]: Delhi Airport Transfer
          - link "Goa Goa Airport Transfer" [ref=e675] [cursor=pointer]:
            - /url: " https://www.easemytrip.com/cabs/cabs-from-goa-airport/"
            - img "Goa" [ref=e677]
            - paragraph [ref=e679]: Goa Airport Transfer
          - link "Mumbai Mumbai Airport Transfer" [ref=e681] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
            - img "Mumbai" [ref=e683]
            - paragraph [ref=e685]: Mumbai Airport Transfer
      - generic [ref=e687]:
        - generic [ref=e688]:
          - heading "Flexible Hourly Car Rentals in India" [level=2] [ref=e689]
          - paragraph [ref=e690]: Rent a car by the hour for convenient and affordable travel within major Indian cities. Enjoy the freedom to explore at your own pace.
        - generic [ref=e691]:
          - generic [ref=e693]:
            - generic [ref=e696]:
              - img "Delhi" [ref=e698]
              - generic [ref=e700]:
                - generic [ref=e701]:
                  - generic [ref=e702]:
                    - strong [ref=e703]: Delhi
                    - paragraph [ref=e704]: Delhi, India
                  - img "copy-clock" [ref=e707]
                - link "From ₹940 Book red-arrow" [ref=e709] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-delhi/
                  - generic [ref=e710]:
                    - paragraph [ref=e712]: From ₹940
                    - generic [ref=e714]:
                      - text: Book
                      - img "red-arrow" [ref=e715]
            - generic [ref=e718]:
              - img "Hyderabad-car" [ref=e720]
              - generic [ref=e722]:
                - generic [ref=e723]:
                  - generic [ref=e724]:
                    - strong [ref=e725]: Hyderabad
                    - paragraph [ref=e726]: Andhra Pradesh, India
                  - img "copy-clock" [ref=e729]
                - link "From ₹1,400 Book red-arrow" [ref=e731] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-hyderabad/
                  - generic [ref=e732]:
                    - paragraph [ref=e734]: From ₹1,400
                    - generic [ref=e736]:
                      - text: Book
                      - img "red-arrow" [ref=e737]
            - generic [ref=e740]:
              - img "Chennai-car" [ref=e742]
              - generic [ref=e744]:
                - generic [ref=e745]:
                  - generic [ref=e746]:
                    - strong [ref=e747]: Chennai
                    - paragraph [ref=e748]: Tamil Nadu, India
                  - img "copy-clock" [ref=e751]
                - link "From ₹1,500 Book red-arrow" [ref=e753] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-chennai/
                  - generic [ref=e754]:
                    - paragraph [ref=e756]: From ₹1,500
                    - generic [ref=e758]:
                      - text: Book
                      - img "red-arrow" [ref=e759]
            - generic [ref=e762]:
              - img "Bangaluru-car" [ref=e764]
              - generic [ref=e766]:
                - generic [ref=e767]:
                  - generic [ref=e768]:
                    - strong [ref=e769]: Bangaluru
                    - paragraph [ref=e770]: Karnataka, India
                  - img "copy-clock" [ref=e773]
                - link "From ₹1,200 Book red-arrow" [ref=e775] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-bengaluru/
                  - generic [ref=e776]:
                    - paragraph [ref=e778]: From ₹1,200
                    - generic [ref=e780]:
                      - text: Book
                      - img "red-arrow" [ref=e781]
            - generic [ref=e784]:
              - img "kolkata" [ref=e786]
              - generic [ref=e788]:
                - generic [ref=e789]:
                  - generic [ref=e790]:
                    - strong [ref=e791]: Kolkata
                    - paragraph [ref=e792]: Kolkata, India
                  - img "copy-clock" [ref=e795]
                - link "From ₹1,100 Book red-arrow" [ref=e797] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-kolkata/
                  - generic [ref=e798]:
                    - paragraph [ref=e800]: From ₹1,100
                    - generic [ref=e802]:
                      - text: Book
                      - img "red-arrow" [ref=e803]
            - generic [ref=e806]:
              - img "Ahmedabad-car" [ref=e808]
              - generic [ref=e810]:
                - generic [ref=e811]:
                  - generic [ref=e812]:
                    - strong [ref=e813]: Ahmedabad
                    - paragraph [ref=e814]: Ahmedabad, India
                  - img "copy-clock" [ref=e817]
                - link "From ₹1,250 Book red-arrow" [ref=e819] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-ahmedabad/
                  - generic [ref=e820]:
                    - paragraph [ref=e822]: From ₹1,250
                    - generic [ref=e824]:
                      - text: Book
                      - img "red-arrow" [ref=e825]
            - generic [ref=e828]:
              - img "jaipur-car" [ref=e830]
              - generic [ref=e832]:
                - generic [ref=e833]:
                  - generic [ref=e834]:
                    - strong [ref=e835]: Jaipur
                    - paragraph [ref=e836]: Jaipur, India
                  - img "copy-clock" [ref=e839]
                - link "From ₹1,000 Book red-arrow" [ref=e841] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-jaipur/
                  - generic [ref=e842]:
                    - paragraph [ref=e844]: From ₹1,000
                    - generic [ref=e846]:
                      - text: Book
                      - img "red-arrow" [ref=e847]
            - generic [ref=e850]:
              - img "varansi-car" [ref=e852]
              - generic [ref=e854]:
                - generic [ref=e855]:
                  - generic [ref=e856]:
                    - strong [ref=e857]: Varanasi
                    - paragraph [ref=e858]: Uttar Pradesh, India
                  - img "copy-clock" [ref=e861]
                - link "From ₹1,260 Book red-arrow" [ref=e863] [cursor=pointer]:
                  - /url: https://www.easemytrip.com/cabs/car-rental-varanasi/
                  - generic [ref=e864]:
                    - paragraph [ref=e866]: From ₹1,260
                    - generic [ref=e868]:
                      - text: Book
                      - img "red-arrow" [ref=e869]
          - generic:
            - button [ref=e870] [cursor=pointer]
            - button [ref=e871] [cursor=pointer]
      - generic [ref=e873]:
        - generic [ref=e874]:
          - heading "Seamless Overseas Airport Transfers" [level=2] [ref=e875]
          - paragraph [ref=e876]: Heading to an international destination? Pre-book your Overseas Airport Transfer and enjoy seamless rides from the airport to your hotel or any location in the city
        - generic [ref=e877]:
          - generic [ref=e879]:
            - link "landon London Airport Transfer" [ref=e882] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/london-heathrow-airport/
              - generic [ref=e883]:
                - img "landon" [ref=e885]
                - generic [ref=e887]: London Airport Transfer
            - link "Singapore Singapore Airport Transfer" [ref=e891] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/changi-international-airport/
              - img "Singapore" [ref=e893]
              - generic [ref=e895]: Singapore Airport Transfer
            - link "Dubai Dubai Airport Transfer" [ref=e899] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/dubai-airport/
              - img "Dubai" [ref=e901]
              - generic [ref=e903]: Dubai Airport Transfer
            - link "Bangkok Airport Bangkok Airport Transfer" [ref=e907] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/bangkok-suvarnabhumi-airport/
              - img "Bangkok Airport" [ref=e909]
              - generic [ref=e911]: Bangkok Airport Transfer
            - link "Abu Dhabi Abu Dhabi Ariport Transfer" [ref=e915] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/abu-dhabi-international-airport/
              - img "Abu Dhabi" [ref=e917]
              - generic [ref=e919]: Abu Dhabi Ariport Transfer
            - link "Kuala Lumpur Kuala Lumpur Airport Transfer" [ref=e923] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/kuala-lumpur-international-airport/
              - img "Kuala Lumpur" [ref=e925]
              - generic [ref=e927]: Kuala Lumpur Airport Transfer
            - link "Almaty Almaty Airport Transfer" [ref=e931] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/almaty-international-airport/
              - img "Almaty" [ref=e933]
              - generic [ref=e935]: Almaty Airport Transfer
            - link "Sharjah Sharjah Airport Transfer" [ref=e939] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/sharjah-international-airport
              - img "Sharjah" [ref=e941]
              - generic [ref=e943]: Sharjah Airport Transfer
            - link "Bali Bali Ngurah Rai Airport Transfer" [ref=e947] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/ngurah-rai-airport
              - img "Bali" [ref=e949]
              - generic [ref=e951]: Bali Ngurah Rai Airport Transfer
            - link "melbourne.t Melbourne Airport Transfer" [ref=e955] [cursor=pointer]:
              - /url: https://www.easemytrip.com/cabs/overseas-airport-transfers/tullamarine-airport/
              - img "melbourne.t" [ref=e957]
              - generic [ref=e959]: Melbourne Airport Transfer
          - generic:
            - button [ref=e960] [cursor=pointer]
            - button [ref=e961] [cursor=pointer]
      - generic [ref=e963]:
        - heading "Benefits To Book Cab With Us" [level=2] [ref=e964]
        - generic [ref=e965]:
          - generic [ref=e966]:
            - img [ref=e968]
            - generic [ref=e969]:
              - paragraph [ref=e970]: 10,000+ Routes Covered
              - paragraph [ref=e971]: We ensure that you can travel to almost any city to city ride seamlessly across India.
          - generic [ref=e972]:
            - img [ref=e974]
            - generic [ref=e975]:
              - paragraph [ref=e976]: 150+ Countries Wordwide
              - paragraph [ref=e977]: No matter where you travel, EaseMyTrip provides reliable cab services globally.
          - generic [ref=e978]:
            - img [ref=e980]
            - generic [ref=e981]:
              - paragraph [ref=e982]: 100% Full Refund Policy
              - paragraph [ref=e983]: We offer free cancellation on cab bookings in select cases for your convenience.
          - generic [ref=e984]:
            - img [ref=e986]
            - generic [ref=e987]:
              - paragraph [ref=e988]: 24/7 Support
              - paragraph [ref=e989]: Our dedicated support team is available around the clock to assist you
      - generic [ref=e993]:
        - generic [ref=e994]:
          - generic [ref=e995]:
            - heading "Ride More, Pay Less! Save Up To 10% On Your Next Cab Booking." [level=2] [ref=e996]
            - paragraph [ref=e997]: Travel affordably with exclusive savings on all cab bookings.
            - paragraph [ref=e998]:
              - strong [ref=e999]: "Use Code : EMTCAB"
          - link "Book Now" [ref=e1001] [cursor=pointer]:
            - /url: https://www.easemytrip.com/offers/cab-deal.html
        - img "blue-img" [ref=e1003]
      - generic [ref=e1006]:
        - heading "Hassle-Free Cab Booking with EaseMyTrip" [level=2] [ref=e1007]
        - paragraph [ref=e1008]: Are you tired of the never-ending struggle to book a cab online, especially during unfavorable weather conditions or in emergency situations? Look no further! EaseMyTrip is here to provide you with a seamless and convenient solution for all your cab booking needs. As a customer-centric company, we strive to deliver the best services to our travellers, ensuring a stress-free journey every time.
        - heading "Unmatched Variety of Cabs and Discounts" [level=3] [ref=e1009]
        - paragraph [ref=e1010]: At EaseMyTrip, we believe in providing our customers with a wide selection of cab options to cater to their diverse needs. Our extensive network consists of 4000+ cab operators through different vendors, ensuring you always have a reliable and comfortable mode of transportation available. Choose from a range of categories, including Hatchbacks, sedans, SUVs, and more, depending on your preferences and group size.
        - paragraph [ref=e1011]: Moreover, we understand the value of saving money while traveling. That's why EaseMyTrip offers discounted rates on taxi services. By booking through our platform, you can enjoy cost-effective cab rides without compromising on quality and reliability.
        - link "Read More" [ref=e1013] [cursor=pointer]:
          - /url: javascript:void(0)
      - generic [ref=e1016]:
        - img [ref=e1017]
        - generic [ref=e1018]:
          - paragraph [ref=e1019]: Hassle Free. 24X7 on-trip assistance
          - paragraph [ref=e1020]:
            - img [ref=e1022]
            - text: 011 - 43131313, 43030303
          - paragraph [ref=e1023]:
            - img [ref=e1025]
            - text: Care@easemytrip.com
      - generic [ref=e1027]:
        - heading "Frequently Asked Questions" [level=3] [ref=e1029]
        - generic [ref=e1030]:
          - generic [ref=e1032] [cursor=pointer]: How can I Book a Cab from EaseMyTrip?
          - generic [ref=e1034] [cursor=pointer]: What Car Categories Do You Provide?
          - generic [ref=e1036] [cursor=pointer]: Do you Offer Multiple Pickups Or Drops?
          - generic [ref=e1038] [cursor=pointer]: Is There any Convenience Charge on Cab Bookings made via the Web/App?
          - generic [ref=e1040] [cursor=pointer]: What should I Do If I have to Carry a Lot of Luggage during the Journey?
          - generic [ref=e1042] [cursor=pointer]: How can I Find the Best Cab Booking Offers & Deals?
    - generic [ref=e1044]:
      - heading "Popular Cab Services" [level=4] [ref=e1045]
      - generic [ref=e1046]:
        - button "Airport Taxi" [ref=e1047] [cursor=pointer]
        - button "Hourly Car Rental" [ref=e1048] [cursor=pointer]
        - button "Outstation Taxi" [ref=e1049] [cursor=pointer]
        - button "Service Taxi" [ref=e1050] [cursor=pointer]
      - generic [ref=e1051]:
        - generic [ref=e1052]:
          - link "Bengaluru" [ref=e1054] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-bengaluru-airport/
            - generic [ref=e1055]: Bengaluru
          - link "Delhi" [ref=e1057] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-delhi-airport/
            - generic [ref=e1058]: Delhi
          - link "Mumbai" [ref=e1060] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-mumbai-airport/
            - generic [ref=e1061]: Mumbai
          - link "Hyderabad" [ref=e1063] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-hyderabad-airport/
            - generic [ref=e1064]: Hyderabad
        - generic [ref=e1065]:
          - link "Chennai" [ref=e1067] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-chennai-airport/
            - generic [ref=e1068]: Chennai
          - link "Bhubaneswar" [ref=e1070] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-bhubaneswar-airport/
            - generic [ref=e1071]: Bhubaneswar
          - link "Goa" [ref=e1073] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-goa-airport/
            - generic [ref=e1074]: Goa
          - link "Pune" [ref=e1076] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-pune-airport/
            - generic [ref=e1077]: Pune
        - generic [ref=e1078]:
          - link "Cochin" [ref=e1080] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-cochin-airport/
            - generic [ref=e1081]: Cochin
          - link "Kolkata" [ref=e1083] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-kolkata-airport/
            - generic [ref=e1084]: Kolkata
          - link "Amritsar" [ref=e1086] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-amritsar-airport/
            - generic [ref=e1087]: Amritsar
          - link "Jaipur" [ref=e1089] [cursor=pointer]:
            - /url: https://www.easemytrip.com/cabs/cabs-from-jaipur-airport/
            - generic [ref=e1090]: Jaipur
  - generic [ref=e1092]:
    - generic [ref=e1095]:
      - generic [ref=e1096]:
        - list [ref=e1098]:
          - button "OUR OFFERINGS" [ref=e1099] [cursor=pointer]
          - button "QUICK LINKS" [ref=e1100] [cursor=pointer]
          - button "POPULAR DESTINATION" [ref=e1101] [cursor=pointer]
          - button "INTERNATIONAL DESTINATION" [ref=e1102] [cursor=pointer]
          - button "POPULAR AIRLINE" [ref=e1103] [cursor=pointer]
          - button "CONNECT WITH US" [ref=e1104] [cursor=pointer]
          - button "OFFERS" [ref=e1105] [cursor=pointer]
          - button "EMT INSIGHTS" [ref=e1106] [cursor=pointer]
          - button "MEDIA" [ref=e1107] [cursor=pointer]
          - link "INVESTOR RELATIONS" [ref=e1108] [cursor=pointer]:
            - /url: https://www.easemytrip.com/investor-relations.html
          - link "CURRENT OPENINGS" [ref=e1109] [cursor=pointer]:
            - /url: https://www.easemytrip.com/career.html
        - generic [ref=e1111]:
          - paragraph [ref=e1112]: Make your travel easy with a wide range of products and services.
          - list [ref=e1114]:
            - listitem [ref=e1115]:
              - link "Flight" [ref=e1116] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/
            - listitem [ref=e1117]:
              - link "Hotels" [ref=e1118] [cursor=pointer]:
                - /url: https://www.easemytrip.com/hotels/
            - listitem [ref=e1119]:
              - link "Trains" [ref=e1120] [cursor=pointer]:
                - /url: https://www.easemytrip.com/railways/
            - listitem [ref=e1121]:
              - link "Holidays" [ref=e1122] [cursor=pointer]:
                - /url: https://www.easemytrip.com/holidays/
            - listitem [ref=e1123]:
              - link "Bus" [ref=e1124] [cursor=pointer]:
                - /url: https://www.easemytrip.com/bus/
            - listitem [ref=e1125]:
              - link "Flight Status" [ref=e1126] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/flight-status/
            - listitem [ref=e1127]:
              - link "Cabs" [ref=e1128] [cursor=pointer]:
                - /url: https://www.easemytrip.com/cabs/
            - listitem [ref=e1129]:
              - link "Airlines" [ref=e1130] [cursor=pointer]:
                - /url: https://www.easemytrip.com/directory/airlines.html
            - listitem [ref=e1131]:
              - link "Airports" [ref=e1132] [cursor=pointer]:
                - /url: https://www.easemytrip.com/directory/airports-in-india.html
            - listitem [ref=e1133]:
              - link "Travel Guides" [ref=e1134] [cursor=pointer]:
                - /url: https://www.easemytrip.com/travel-guides.html
            - listitem [ref=e1135]:
              - link "Check PNR Status" [ref=e1136] [cursor=pointer]:
                - /url: https://www.easemytrip.com/railways/pnr-status/
            - listitem [ref=e1137]:
              - link "EMT PRO" [ref=e1138] [cursor=pointer]:
                - /url: https://www.easemytrip.com/emtpro
            - listitem [ref=e1139]:
              - link "Activities" [ref=e1140] [cursor=pointer]:
                - /url: https://www.easemytrip.com/activities/
            - listitem [ref=e1141]:
              - link "Travel Updates" [ref=e1142] [cursor=pointer]:
                - /url: https://www.easemytrip.com/travel-updates.html
            - listitem [ref=e1143]:
              - link "Corporate travel" [ref=e1144] [cursor=pointer]:
                - /url: https://www.easemytrip.com/corporate
            - listitem [ref=e1145]:
              - link "Blog" [ref=e1146] [cursor=pointer]:
                - /url: https://www.easemytrip.com/blog/
            - listitem [ref=e1147]:
              - link "Flight Check-in" [ref=e1148] [cursor=pointer]:
                - /url: https://www.easemytrip.com/flights/web-check-in/
            - listitem [ref=e1149]:
              - link "VIP Cabs" [ref=e1150] [cursor=pointer]:
                - /url: https://www.easemytrip.com/bookvipcabs.html
      - generic [ref=e1151]:
        - generic [ref=e1152]:
          - img "EaseMyTrip.com" [ref=e1154]
          - paragraph [ref=e1156]: EaseMyTrip offers 'End to End' travel solutions including air tickets for more than 400 international and domestic airlines, hotel bookings for nearly 1 million hotels in India and abroad, cab booking with 4000+ cab operators, bus tickets with 2000+ bus operators, and railway tickets in India for all major cities.
        - generic [ref=e1157]:
          - generic [ref=e1158]: DOWNLOAD EASEMYTRIP APP
          - generic [ref=e1160]:
            - link "Download on Android" [ref=e1162] [cursor=pointer]:
              - /url: //play.google.com/store/apps/details?id=com.easemytrip.android
              - img "Download on Android" [ref=e1163]
            - link "Download on IOS" [ref=e1165] [cursor=pointer]:
              - /url: https://itunes.apple.com/in/app/easemytrip-flight-booking/id1053030595?mt=8
              - img "Download on IOS" [ref=e1166]
        - generic [ref=e1167]:
          - generic [ref=e1168]: SCAN QR CODE
          - img [ref=e1172]
    - generic [ref=e1173]:
      - generic [ref=e1174]: Copyright © 2026 EaseMyTrip
      - img [ref=e1176]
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
  34 |     this.pickupCalendar     = page.locator("//div[@id='pickCalender']").first();
  35 |     this.datepickerDiv      = page.locator('#ui-datepicker-div');
  36 |     this.hoursList          = page.locator('#hr > ul > li:nth-child(1)');
  37 |     this.minutesList        = page.locator('#min > ul > li:nth-child(3)');
  38 |     this.doneButton         = page.locator("//div[@onclick='Done(event)']");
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
> 65 |     await this.toInput.click();
     |                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  66 |     await this.toInput.type(location);
  67 |     await this.autoSuggestion.click();
  68 |   }
  69 | 
  70 |   async selectDate(day: string): Promise<void> {
  71 |     await this.pickupCalendar.click();
  72 |     await this.datepickerDiv.getByRole('link', { name: day, exact: true }).click();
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