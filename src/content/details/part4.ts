import type { LessonDetail } from "../lessonTypes";

const details: Record<number, LessonDetail> = {
  76: {
    goal: "Package a destination and its record ID into one route parameter object.",
    why: "Detail screens need to know both which screen to open and which record to show, without storing the whole record in navigation state.",
    steps: [
      "x = 3 is the selected movie ID passed to the detail route.",
      "x => ({screen: 'Movie', id: x}) returns a new object containing the destination name and the ID.",
      "For 3 the result is {screen: 'Movie', id: 3}; for 0 it is {screen: 'Movie', id: 0}. Zero is kept because it is a valid value.",
      "The detail screen reads the id, looks up the record in the shared list and renders it. If the lookup fails, it shows a not-found state.",
    ],
    mistakes: [
      { mistake: "Passing the entire movie object through the route.", fix: "Pass the stable ID and read the current record from the source of truth." },
      { mistake: "Forgetting that ID 0 is falsey and dropping it with ||.", fix: "Check id !== undefined or use route param parsing that accepts 0." },
    ],
    android: "In Expo Router or React Navigation, navigate to Movie/3 and read params.id on the detail screen. Returning to the list should preserve the list state.",
    recap: [
      "Route params describe the destination and identity of the record.",
      "Prefer stable IDs over passing full objects.",
      "Treat 0 as a valid ID.",
    ],
  },
  77: {
    goal: "Serialize a named draft with JSON.stringify before saving it.",
    why: "Local storage keeps strings; wrapping fields under a key keeps the saved draft extensible and easy to validate on read.",
    steps: [
      "JSON.stringify({draft: x}) converts the object {draft: value} into a single JSON string for storage.",
      "For ' Write ' the result text is {\"draft\":\" Write \"}. The spaces inside the string are preserved as part of the value.",
      "Quotes inside the value are escaped in the JSON output. The preview shows the escaped string so you can see the exact storage format.",
      "When loading, JSON.parse(raw) reverses the process. Check that the parsed value has a string draft before using it.",
    ],
    mistakes: [
      { mistake: "Saving the raw string and later expecting an object.", fix: "Wrap it in an object and stringify, then parse and read the property on load." },
      { mistake: "Parsing unvalidated storage data directly into UI state.", fix: "Validate the parsed shape and fall back to an empty draft on errors." },
    ],
    android: "Save a note draft to AsyncStorage before the user closes Expo Go. On reopen, parse it and restore the editor; wrap parse in try/catch for corrupted data.",
    recap: [
      "JSON.stringify turns objects into storage strings.",
      "Include a version or shape you can validate later.",
      "JSON.parse restores the object when reading.",
    ],
  },
  78: {
    goal: "Group items into separate arrays for sectioned lists.",
    why: "SectionList needs grouped rows; splitting even and odd items shows the same filtering idea used for Today, Upcoming or priority groups.",
    steps: [
      "The first filter keeps even numbers in their original order. The second filter keeps odd numbers. Each filter returns a new array.",
      "For [2, 4, 6] the result is [[2, 4, 6], []], because all items are even and the odd section is empty.",
      "For [1] the result is [[], [1]]. Both sections exist even when one has no items, which is useful for consistent section rendering.",
      "For [9, 4] the result is [[4], [9]]: even items first, odd items second. Grouping order follows the two filters, not the source order.",
    ],
    mistakes: [
      { mistake: "Using a single loop that mutates shared arrays inside a component render.", fix: "Use filter or a reduce grouping helper to create fresh arrays." },
      { mistake: "Forgetting an empty section when rendering.", fix: "Decide whether to hide empty sections or show an empty message." },
    ],
    android: "Use the same grouping for a SectionList of Today and Later tasks on your phone. Sections with no data can be hidden or show a friendly message.",
    recap: [
      "filter creates groups without mutating the source.",
      "Group order depends on how the filters are applied.",
      "Empty sections still exist as empty arrays.",
    ],
  },
  79: {
    goal: "Calculate equal column widths after page padding and a gap.",
    why: "Card grids need predictable widths on different phones; subtracting fixed spacing before dividing keeps both columns equal and inside the screen.",
    steps: [
      "The screen width is x. Subtract 32 for 16 units of page padding on each side, then subtract 12 for the gap between two columns.",
      "Divide the remaining space by 2 to get each equal column width. For a 360-wide screen: (360 - 32 - 12) / 2 = 158.",
      "For 320 the result is 138, and for 390 it is 173. Smaller phones get narrower cards rather than overflowing.",
      "This formula assumes fixed padding and gap. In real layout you can often use flex: 1 with gap instead of manual math, but the calculation explains what Flexbox does.",
    ],
    mistakes: [
      { mistake: "Dividing the full width by 2 and forgetting padding/gap.", fix: "Subtract every fixed horizontal space before dividing." },
      { mistake: "Forgetting the layout is density-independent.", fix: "Treat units as dp-like logical pixels; React Native scales them for the device." },
    ],
    android: "On a narrow Android phone, two cards with a fixed width of 50% plus gaps can overflow. Use flex: 1 and gap, or this math, and verify on the device.",
    recap: [
      "Subtract padding and gaps before splitting width.",
      "Columns stay equal when the remaining width is divided evenly.",
      "Flexbox can often do this without manual numbers.",
    ],
  },
  80: {
    goal: "Distribute available width between two flex children using ratios.",
    why: "Flex ratios create flexible sidebars, main content and form columns that scale with the screen width.",
    steps: [
      "Two children have flex values 1 and 3. Their combined flex is 4, so the first gets 1/4 of the space and the second gets 3/4.",
      "For x = 360, the widths are 90 and 270. For 320 they are 80 and 240.",
      "For 390 they are 97.5 and 292.5. Fractional layout values are allowed; the platform renders subpixel positions.",
      "The example assumes flexBasis: 0 and no gap or padding. With padding or gaps, subtract those before sharing the remaining space.",
    ],
    mistakes: [
      { mistake: "Giving both children flex: 1 and expecting 25/75.", fix: "Use flex: 1 and flex: 3 so their ratio is 1:3." },
      { mistake: "Mixing fixed width with flex on a child and expecting pure ratio math.", fix: "Remember flex shares remaining space after fixed sizes, gaps and padding." },
    ],
    android: "On Android, a main content column with flex: 3 next to a narrow controls column with flex: 1 adapts cleanly across phone widths.",
    recap: [
      "Flex values divide remaining space proportionally.",
      "Sum the flex values to find each share.",
      "Gaps and fixed sizes reduce the space to share.",
    ],
  },
  81: {
    goal: "Turn a small step index into a consistent spacing value.",
    why: "Using a spacing scale such as 4, 8, 12 or 16 keeps paddings, gaps and margins visually consistent across screens.",
    steps: [
      "The base unit is 4 logical pixels. x is the number of steps you want.",
      "x => x * 4 maps step 1 to 4, step 3 to 12 and step 0 to 0.",
      "For a card with step 3 padding, use 12. For a small gap, use step 1 or 2.",
      "Keeping spacing values on the scale avoids arbitrary 13 or 17 values that make layouts feel uneven.",
    ],
    mistakes: [
      { mistake: "Mixing random spacing numbers on every component.", fix: "Choose a small scale and reuse it through constants or theme tokens." },
      { mistake: "Using margin when padding is needed.", fix: "Use padding inside a container or button; use margin for separation outside." },
    ],
    android: "On the phone, compare a screen with consistent 4-step spacing to one with random margins; the consistent screen looks more polished and is easier to adjust.",
    recap: [
      "A spacing scale starts from a base unit such as 4.",
      "Multiply the step by the base to get the value.",
      "Reuse the scale across the app.",
    ],
  },
  82: {
    goal: "Calculate the borderRadius for a pill-shaped element from its height.",
    why: "Capsules and pill buttons need circular ends, which requires a radius equal to half the total height, not a fixed guess.",
    steps: [
      "The base height is 32. Adding height 4*x gives total height 32 + 4x.",
      "A pill's ends are semicircles whose radius is half the height. Divide (32 + 4x) by 2.",
      "For x = 0 the height is 32 and the radius is 16. For x = 3 the height is 44 and the radius is 22.",
      "For x = 1 the radius is 18. Using the same borderRadius as half the height keeps the left and right ends fully rounded.",
    ],
    mistakes: [
      { mistake: "Using a large fixed radius for every button.", fix: "Derive radius from height / 2 when the pill shape must stay exact." },
      { mistake: "Changing height without updating the radius.", fix: "Compute both from the same size value or use a shared height token." },
    ],
    android: "A pill button with height 44 and borderRadius 22 looks fully rounded on an Android phone. Check that the text is vertically centered inside it.",
    recap: [
      "A pill radius is half of its height.",
      "Increase height intentionally and update the radius together.",
      "Vertical alignment matters as much as the shape.",
    ],
  },
  83: {
    goal: "Choose a column count from the available screen width.",
    why: "Phones should show one column while tablets or wider windows can show two or three without cramping cards.",
    steps: [
      "The expression checks the widest breakpoint first: x >= 720 returns 3 columns.",
      "If not wide enough, x >= 480 returns 2 columns.",
      "Otherwise it returns 1 column. So 360, 320 and 390 all return 1 for a phone-sized width.",
      "Always order conditions from the largest range down so a 720-wide screen does not match the 480 rule first. Equal to 720 counts as 3; equal to 480 counts as 2.",
    ],
    mistakes: [
      { mistake: "Using minWidth on the wrong side and missing tablet widths.", fix: "Compare the actual available width against clear breakpoints." },
      { mistake: "Measuring the whole screen when the grid sits inside padding or a sidebar.", fix: "Use the container width from onLayout when needed." },
    ],
    android: "Rotate an Android phone or resize a tablet window and re-compute columns from useWindowDimensions. The grid should reflow from one to two columns with no clipped cards.",
    recap: [
      "Breakpoints map width ranges to column counts.",
      "Check larger thresholds first.",
      "Use container width when the grid is not full-screen.",
    ],
  },
  84: {
    goal: "Calculate a 16:9 height from a given width and round to a whole number.",
    why: "Video players, image placeholders and cards often need a fixed aspect ratio so layout does not jump when content loads.",
    steps: [
      "Aspect ratio 16:9 means height = width * 9 / 16. Multiply the width by 9/16.",
      "For 360 wide: 360 * 9 / 16 = 202.5. Math.round turns it into 203.",
      "For 320 wide the value is 180. For 390 wide it is 219.375, rounded to 219.",
      "Use the same formula with aspectRatio: 16 / 9 in style when you want the layout engine to compute the height.",
    ],
    mistakes: [
      { mistake: "Multiplying width by 9/16 but forgetting to round pixels.", fix: "Use Math.round for whole-number dimensions or let aspectRatio handle it." },
      { mistake: "Swapping width and height in the ratio.", fix: "For a wider-than-tall media box, height is smaller: width * 9 / 16." },
    ],
    android: "Use aspectRatio: 16 / 9 on a media placeholder in Expo Go and confirm the card keeps its shape while the image loads on a slow phone.",
    recap: [
      "height = width × (height ratio / width ratio).",
      "Round to whole logical units when calculating manually.",
      "aspectRatio in style can do this automatically.",
    ],
  },
  85: {
    goal: "Center a fixed-width card by calculating equal side margins.",
    why: "A modal card or empty-state panel with a fixed width needs equal leftover space on both sides to stay centered.",
    steps: [
      "The card is 280 units wide and the available width is x.",
      "Subtract the card width: x - 280 is the total leftover space.",
      "Divide by 2 so each side gets the same amount. On a 360 screen: (360 - 280) / 2 = 40 units on each side.",
      "For 320 the offset is 20; for 390 it is 55. If x is smaller than 280, the result becomes negative and the card would overflow; use maxWidth: '100%' or flex layout for small screens.",
    ],
    mistakes: [
      { mistake: "Forgetting that widths smaller than the card overflow.", fix: "Cap the card width or use alignSelf: 'center' with horizontal margins." },
      { mistake: "Using a fixed margin on only one side.", fix: "Split leftover space equally for true centering." },
    ],
    android: "A centered dialog on a narrow Android phone should shrink or scroll rather than clipping. Prefer width: '90%' and maxWidth: 280 when possible.",
    recap: [
      "Side offset = (available width - card width) / 2.",
      "Handle widths smaller than the card.",
      "alignSelf: 'center' and maxWidth are often simpler.",
    ],
  },
  86: {
    goal: "Limit reading width while keeping a 20-unit margin on each side.",
    why: "On tablets and large phones, very long text lines are hard to read; a capped content column stays comfortable.",
    steps: [
      "x - 40 reserves 20 units on the left and 20 on the right of the screen.",
      "Math.min(560, x - 40) caps the content width at 560 units while still respecting the side margins on smaller screens.",
      "For 360 the result is 320; for 320 it is 280; for 390 it is 350. None of those reaches the cap.",
      "On a 900-wide tablet the same rule returns 560, leaving extra space outside the reading column. Center the column or align it with the page margin.",
    ],
    mistakes: [
      { mistake: "Setting width to 560 on a phone and causing clipping.", fix: "Use maxWidth with width: '100%' or Math.min so narrow screens shrink." },
      { mistake: "Capping the column but forgetting to center it on tablets.", fix: "Combine maxWidth with alignSelf: 'center' or page padding." },
    ],
    android: "On a tablet in landscape, a 560-unit reading column keeps text lines readable and prevents cards from stretching edge to edge.",
    recap: [
      "Subtract horizontal margins before choosing width.",
      "Use Math.min or maxWidth to cap large screens.",
      "Center the capped column for readability.",
    ],
  },
  87: {
    goal: "Calculate how many rows are needed when a row holds three tiles.",
    why: "Wrapping grids and badges rely on rounding up the number of rows needed so the last partial row still renders.",
    steps: [
      "Each row fits 3 tiles. Divide the tile count x by 3 to see how many full rows exist.",
      "Math.ceil rounds up. 3 tiles need exactly 1 row, so the result is 1.",
      "For 0 tiles the result is 0 rows. For 1 tile the result is 1 row even though it is only one third full.",
      "For 4 tiles the result would be 2 rows: one full row and one row with one tile.",
    ],
    mistakes: [
      { mistake: "Using floor and hiding the last partial row.", fix: "Use Math.ceil when partial rows must be counted." },
      { mistake: "Computing rows but still rendering a fixed height.", fix: "Let the container grow with the row count or calculate height from rows * rowHeight." },
    ],
    android: "In a flexWrap row on Android, the card height should grow when items wrap to a new line. Verify by adding one item beyond a full row.",
    recap: [
      "Rows = ceil(count / itemsPerRow).",
      "Zero items need zero rows.",
      "Partial rows count as one row.",
    ],
  },
  88: {
    goal: "Scale values into the valid 0–1 opacity range and clamp the maximum.",
    why: "Opacity and intensity animations accept values between 0 and 1; clamping prevents invisible or invalid styles.",
    steps: [
      "The input x is a step amount, scaled by dividing by 8 to map 0–8 into 0–1.",
      "Math.min(1, ...) caps the result so any value above 8 stays at fully opaque 1 instead of overflowing.",
      "For x = 3, 3/8 = 0.375. For 0 it is 0; for 1 it is 0.125.",
      "For negative inputs the formula would go below 0; wrap with Math.max(0, ...) if negative values are possible.",
    ],
    mistakes: [
      { mistake: "Using an opacity above 1 or below 0.", fix: "Clamp with Math.min(1, Math.max(0, value))." },
      { mistake: "Animating opacity without considering reduced motion.", fix: "Keep critical text readable and respect accessibility motion settings." },
    ],
    android: "Fade a disabled button's opacity from 1 to 0.4 on Android using a clamped value, and verify text contrast at the lowest opacity.",
    recap: [
      "Opacity ranges from 0 (transparent) to 1 (opaque).",
      "Scale and clamp values before passing them to style.",
      "Check readability at the lowest opacity.",
    ],
  },
  89: {
    goal: "Reserve enough space for the Android safe area while keeping a minimum margin.",
    why: "Modern Android phones have gesture bars and cutouts; a bottom action bar must never sit under the system gesture area.",
    steps: [
      "x is the reported bottom inset from the device. The design requires at least 8 units of spacing.",
      "Math.max(8, x) chooses whichever is larger: the device inset or the minimum margin.",
      "For x = 0, 1 or 3 the result is 8, so small values still get the minimum breathing room.",
      "For an inset of 24 the result is 24, so the bar moves above the gesture area instead of being covered.",
    ],
    mistakes: [
      { mistake: "Using a fixed bottom padding that ignores gesture bars.", fix: "Use useSafeAreaInsets or SafeAreaView from react-native-safe-area-context and max with your minimum spacing." },
      { mistake: "Applying safe area padding twice from both a wrapper and the bar.", fix: "Decide which container owns the inset and avoid double padding." },
    ],
    android: "On Android with gesture navigation, test a bottom button bar on a phone with a cutout. The last button should stay fully tappable above the gesture bar.",
    recap: [
      "Device insets vary by phone and navigation mode.",
      "Use Math.max(minimum, inset) for bottom spacing.",
      "Test on a real device with gesture navigation enabled.",
    ],
  },
  90: {
    goal: "Recognize successful HTTP statuses with the 200–299 range.",
    why: "fetch does not reject on HTTP errors, so checking the status range or response.ok determines whether a request really succeeded.",
    steps: [
      "x >= 200 checks the lower bound; x < 300 checks the upper bound. Both must be true for a success status.",
      "200, 201 and 204 all fall in the range, so each returns true here.",
      "A 404 or 500 also resolves fetch's promise, but this test returns false, letting your code throw and show an error state.",
      "response.ok in the Fetch API uses the same idea: true for status 200 through 299.",
    ],
    mistakes: [
      { mistake: "Checking only x === 200 and treating 201/204 as errors.", fix: "Accept the whole 2xx range or use response.ok." },
      { mistake: "Assuming fetch rejects automatically on 404.", fix: "Explicitly check ok or status and throw when not successful." },
    ],
    android: "When your Expo app talks to a real API, handle 2xx as success and show a retry state for 4xx/5xx. Test with the simulated statuses in this course first.",
    recap: [
      "Success is any status from 200 to 299.",
      "response.ok reflects the 2xx range.",
      "HTTP error statuses still resolve fetch promises.",
    ],
  },
  91: {
    goal: "Group HTTP status codes by their hundreds digit.",
    why: "Response families make error handling readable: 2xx success, 4xx client problem, 5xx server problem.",
    steps: [
      "Divide the status code by 100: 200 / 100 = 2, 404 / 100 = 4.04, 503 / 100 = 5.03.",
      "Math.floor removes the fractional part to get the family digit.",
      "Appending 'xx' gives labels such as '2xx' for 200, 201 and 204.",
      "A 429 becomes '4xx' and a 503 becomes '5xx'. The full status code is still needed when you want a specific message.",
    ],
    mistakes: [
      { mistake: "Using the full code as the retry policy.", fix: "Group by family for high-level handling, then special-case codes like 429 when needed." },
      { mistake: "Forgetting Math.floor and getting decimals.", fix: "Round down because all codes in the same hundred share a family." },
    ],
    android: "Log status families in an Expo request helper and show different messages on the phone for 4xx and 5xx errors instead of one generic failure.",
    recap: [
      "status / 100 with Math.floor gives the family.",
      "2xx success, 4xx client errors, 5xx server errors.",
      "Use the exact code for specific behavior like 429.",
    ],
  },
  92: {
    goal: "Handle 204 No Content responses without trying to parse a body.",
    why: "Some successful API calls return no body; calling response.json() on them can fail or leave the UI stuck.",
    steps: [
      "x => x === 204 ? 'Skip body' : 'Check content' checks whether the response explicitly has no content.",
      "For 204, return without calling response.json() and treat the action as successful.",
      "For 200 and 201, inspect the content type or status and parse the body when appropriate.",
      "The rule is about what the response contains, not just whether the status is a success.",
    ],
    mistakes: [
      { mistake: "Always calling response.json() after a successful status.", fix: "Skip parsing for 204 and check the content-type/body for others." },
      { mistake: "Treating an empty response as an error.", fix: "A 204 or 205 can be a valid success with no data to render." },
    ],
    android: "After saving or deleting in an Expo app, handle a 204 response without updating state from a parsed body; show a confirmation and refresh if needed.",
    recap: [
      "204 means success with no content.",
      "Do not parse a body that does not exist.",
      "In a real request helper, skip JSON parsing when the status is 204.",
    ],
  },
  93: {
    goal: "Encode a query parameter value so spaces and symbols are safe in a URL.",
    why: "Search terms on phones can contain spaces, ampersands and Arabic text; encoding keeps the URL valid and prevents broken requests.",
    steps: [
      "encodeURIComponent(' Write ') converts each space to %20, producing %20Write%20.",
      "For '  milk' each leading space becomes %20, giving %20%20milk. Letters and digits stay readable.",
      "For 'TEA' there is nothing special to encode, so the result is 'TEA'.",
      "Encode the individual value, not the whole URL. URLSearchParams or building query strings around encoded values is safer.",
    ],
    mistakes: [
      { mistake: "Concatenating raw user text into a URL.", fix: "Wrap each query parameter value with encodeURIComponent." },
      { mistake: "Encoding the whole URL including :// and ?.", fix: "Encode only the values you place into the query string." },
    ],
    android: "On a phone, search for a city with a space and confirm the encoded request looks right. This matters before connecting the app to a real weather API.",
    recap: [
      "encodeURIComponent encodes one query value.",
      "Spaces become %20.",
      "Do not encode the full URL.",
    ],
  },
  94: {
    goal: "Normalize a search value into a lowercase, hyphenated slug.",
    why: "APIs often expect slugs like new-york while users type mixed case with extra spaces; normalizing produces a predictable request.",
    steps: [
      "x.trim() removes outer whitespace so leading or trailing spaces do not create dangling hyphens.",
      ".toLowerCase() converts uppercase letters to lowercase.",
      ".replace(/ +/g, '-') replaces every run of one or more spaces with a single hyphen. Repeated spaces collapse into one hyphen.",
      "For ' Write ' the result is 'write'; '  milk' becomes 'milk'; 'TEA' becomes 'tea'. 'New York' becomes 'new-york'.",
    ],
    mistakes: [
      { mistake: "Replacing spaces before trimming, producing leading hyphens.", fix: "Trim first, then lowercase, then replace spaces." },
      { mistake: "Using replace(' ', '-') which only replaces the first space.", fix: "Use a global regex such as / +/g or replaceAll." },
    ],
    android: "Before calling a city endpoint from your phone, normalize the TextInput value this way. Test 'New York' and ' New   York ' and confirm both produce new-york.",
    recap: [
      "Trim first, lowercase second, replace spaces last.",
      "Use a global regex to replace all spaces.",
      "Slugs remove outer and duplicate spaces.",
    ],
  },
  95: {
    goal: "Convert a zero-based page index into an offset for paginated APIs.",
    why: "APIs often request limit=20&offset=40; converting page and page size into the right offset avoids duplicate or skipped records.",
    steps: [
      "Each page contains 20 records. The page index starts at 0.",
      "offset = page * 20. Page 0 starts at record 0, so offset is 0.",
      "For page 1 the offset is 20, meaning skip the first 20 records. For page 3 the offset is 60.",
      "When loading the next page, increment the page index after the previous request succeeds so failed requests do not skip a page.",
    ],
    mistakes: [
      { mistake: "Starting page at 1 while the API expects a zero-based offset.", fix: "Document whether page is 0-based or 1-based and convert consistently." },
      { mistake: "Incrementing page before the request succeeds.", fix: "Update page and offset after a successful response." },
    ],
    android: "In a FlatList load-more flow, show a spinner while page+1 loads and append results rather than replacing the current list on the phone.",
    recap: [
      "offset = pageIndex × pageSize.",
      "Page 0 starts at offset 0.",
      "Advance the page only after success.",
    ],
  },
  96: {
    goal: "Decide whether to retry based on the HTTP status code.",
    why: "Blindly retrying every failure can hammer a server or repeat a bad request; only temporary conditions deserve a retry.",
    steps: [
      "The sample read policy retries only a limited set: 429 Too Many Requests and 503 Service Unavailable.",
      "The array [429, 503] is checked with includes(x). For 200, 201 and 204 the result is 'Stop', because those are successful responses, not retryable errors.",
      "A 400 or 404 should also stop immediately because resending the same request usually fails the same way.",
      "In a real app, respect Retry-After for 429 and cap the number of attempts.",
    ],
    mistakes: [
      { mistake: "Retrying every failed request in an infinite loop.", fix: "Retry only temporary statuses and cap attempts with backoff." },
      { mistake: "Retrying on 400 or 404.", fix: "Fix the request instead; those errors are usually permanent for the same input." },
    ],
    android: "When a request fails on a phone with a flaky connection, show a retry button and cap automatic attempts. Do not keep retrying in the background endlessly.",
    recap: [
      "Retry only temporary errors such as 429 and 503.",
      "Do not retry 4xx validation errors automatically.",
      "Respect Retry-After and limit attempts.",
    ],
  },
  97: {
    goal: "Calculate an exponential retry delay capped at eight seconds.",
    why: "Exponential backoff gives failing servers breathing room, while the cap stops waits from growing forever.",
    steps: [
      "The base delay is 500 ms and doubles with each attempt number x: 500 * 2**x.",
      "For x = 0 the delay is 500 ms. For x = 1 it is 1000 ms. For x = 2 it is 2000 ms.",
      "For x = 3 it is 4000 ms. Math.min(8000, ...) caps the delay so later attempts never wait longer than 8 seconds.",
      "The cap matters when x keeps increasing: 8000 is returned for attempts 4 and above instead of 16 seconds, 32 seconds and so on.",
    ],
    mistakes: [
      { mistake: "Retrying immediately with no delay.", fix: "Wait using backoff so a struggling service has time to recover." },
      { mistake: "Doubling without a cap.", fix: "Clamp with Math.min(maxDelay, ...)." },
    ],
    android: "In an Expo app, combine capped backoff with a visible retry status on the phone so users know the app is waiting rather than frozen.",
    recap: [
      "Delay doubles with each attempt from a base value.",
      "A maximum cap keeps delays reasonable.",
      "Show waiting state to the user.",
    ],
  },
  98: {
    goal: "Check whether cached data is still fresh based on its age.",
    why: "Caching avoids unnecessary requests, but stale data should be refreshed; comparing age against a limit decides when to re-fetch.",
    steps: [
      "x is the age of the cached response in minutes since the last successful refresh.",
      "x < 5 checks whether the age is under five minutes. If true, the data is fresh and can be displayed without a request.",
      "For ages 3, 0 and 1 the result is 'Fresh'. At age 5 or more the result becomes 'Stale' and the app should fetch or show a refresh indicator.",
      "When a response arrives, store its timestamp; later compute age as current time minus that timestamp.",
    ],
    mistakes: [
      { mistake: "Using <= when the cache should expire at exactly five minutes.", fix: "Choose the boundary deliberately and document whether 5 is fresh or stale." },
      { mistake: "Forgetting to update the timestamp after a refresh.", fix: "Save the new timestamp when fresh data is stored." },
    ],
    android: "A weather card on a phone can show cached data immediately when fresh, then silently refresh when stale. Display the last-updated time if offline.",
    recap: [
      "Cache age is current time minus stored timestamp.",
      "A policy like age < 5 defines freshness.",
      "Update timestamps after successful refreshes.",
    ],
  },
  99: {
    goal: "Ignore responses from outdated requests so a slow result cannot overwrite newer data.",
    why: "On slow mobile networks, an old search can finish after a newer one. Request IDs prevent stale responses from updating the screen.",
    steps: [
      "Suppose request 5 is the most recently issued request. The current active ID is 5.",
      "x => x === 5 ? 'Apply' : 'Ignore' applies a result only when the response belongs to the active request.",
      "For response IDs 3, 0 or 1 the result is 'Ignore'. Even if they finish later, they do not replace the newer result.",
      "In a real app, increment a request counter before each fetch and compare the captured ID after await before calling setState.",
    ],
    mistakes: [
      { mistake: "Setting state from every response without checking which request is newest.", fix: "Track the latest request ID or abort the previous request with AbortController." },
      { mistake: "Comparing timestamps loosely when requests can share a tick.", fix: "Use a monotonically increasing request counter." },
    ],
    android: "Type a search query on a phone with slow responses, then change it quickly. Only the result for the latest query should appear on the screen.",
    recap: [
      "Requests can finish out of order.",
      "Apply only the response matching the latest request ID.",
      "Alternatively cancel older requests with AbortController.",
    ],
  },
  100: {
    goal: "Validate an untrusted API object before rendering its fields.",
    why: "Network data can be missing, null or the wrong type; checking the shape prevents crashes such as reading length of undefined in a component.",
    steps: [
      "typeof x.name === 'string' first checks that name exists and is a string, not a number, null or undefined.",
      "Because && short-circuits, x.name.length is only evaluated when the first check is true. This prevents a TypeError when name is missing.",
      "x.name.length > 0 then rejects empty strings. For {name: 'Ali'} and {name: 'Maya'} the result is true; for {name: ''} it is false.",
      "Only after validation should you pass the value to state or display it. A fuller validator also checks IDs, numbers and arrays.",
    ],
    mistakes: [
      { mistake: "Reading x.name.length without checking the type first.", fix: "Guard with typeof x.name === 'string' before accessing string properties." },
      { mistake: "Trusting TypeScript types for data coming from fetch.", fix: "Validate runtime data at the boundary; type annotations are erased at runtime." },
    ],
    android: "When your Expo app receives an API response, validate it before calling setState. If invalid, show a friendly error instead of crashing the phone screen.",
    recap: [
      "Runtime data needs runtime validation.",
      "&& short-circuits to avoid reading properties of missing values.",
      "Check required fields and non-empty strings before rendering.",
    ],
  },
};

export default details;
