RentBhutan location and navigation fix

Replace these files in your existing project:

1. src/app/tenant-home.jsx
2. src/app/my-properties.jsx
3. src/app/add-property.jsx
4. src/context/PropertiesContext.jsx

No change is required to src/components/BottomNavigation.jsx. The replacement
My Properties screen now renders the existing landlord BottomNavigation with
active="properties" and adds a back button to the landlord dashboard.

What changed:
- Tenant Home has a selectable list of all 20 dzongkhags.
- The selected dzongkhag is saved locally with AsyncStorage.
- Available property listings are filtered by the selected dzongkhag.
- Existing addresses in either "Dzongkhag, Locality" or the older
  "Locality, Dzongkhag" order are parsed for filtering.
- Add/Edit Property now asks for dzongkhag and locality separately and saves
  the standard display format "Dzongkhag, Locality".
- My Properties has a back button and landlord bottom navigation.

Notes:
- This uses the current local SQLite property store; it does not connect Firebase.
- Landlord address entry is manual in this update. A map picker / GPS reverse
  geocoding needs a maps/location integration and is not represented as working
  here.
- Existing legacy property rows that do not contain a recognisable dzongkhag
  default to Thimphu for display/filtering. Edit those records to correct them.

After replacing the files, restart Expo:
  npx expo start --go --lan -c
