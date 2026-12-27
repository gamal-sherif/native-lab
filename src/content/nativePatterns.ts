export const nativePatterns: Record<string, string> = {
  "m04-l17":
    "const counter = useCount()\nreturn <><Counter {...counter} /><Counter {...counter} /></>",
  "m04-l18":
    "<ThemeContext.Provider value={theme}>\n  <Toolbar />\n</ThemeContext.Provider>",
  "m04-l19":
    "const [seconds, setSeconds] = useState(0)\nuseEffect(() => {\n  const id = setInterval(() => setSeconds(s => s + 1), 1000)\n  return () => clearInterval(id)\n}, [])",
  "m04-l20":
    "return {...state, rows: state.rows.map(row =>\n  row.id === action.id ? {...row, qty: row.qty + 1} : row\n)}",
  "m04-l21":
    "<FlatList data={contacts} keyExtractor={c => String(c.id)} renderItem={renderContact} />",
  "m04-l23":
    "<ChartBoundary fallback={<Text>Chart unavailable</Text>}>\n  <Chart />\n</ChartBoundary>",
  "m04-l24":
    "const options = useMemo(() => ({ currency }), [currency])\nreturn <MemoRow options={options} />",
  "m04-v3-03": "<Composer key={recipient.id} recipient={recipient} />",
  "m05-l18":
    '<KeyboardAvoidingView style={{flex:1}} behavior="height">\n  <ScrollView keyboardShouldPersistTaps="handled">{fields}</ScrollView>\n</KeyboardAvoidingView>',
  "m05-l19":
    '<Image source={{uri}} style={{width: 240, aspectRatio: 4 / 3}} resizeMode="cover" />',
  "m05-l20":
    'useFocusEffect(useCallback(() => {\n  const s = BackHandler.addEventListener("hardwareBackPress", () => {\n    if (!selected.length) return false\n    clearSelection()\n    return true\n  })\n  return () => s.remove()\n}, [selected.length, clearSelection]))',
  "m05-l21":
    "<FlatList data={articles} renderItem={renderArticle} keyExtractor={a => a.id} initialNumToRender={12} />",
  "m05-l22":
    '<Modal visible={open} onRequestClose={close}>\n  <Button title="Close" onPress={close} />\n</Modal>',
  "m05-v3-01": "<TextInput value={name} onChangeText={setName} />",
  "m05-v3-02":
    "const getItemLayout = (_, index) => ({\n  index, length: 48, offset: index * (48 + 2)\n})",
  "m05-v3-03":
    '<Pressable accessibilityRole="button" accessibilityLabel={deleteLabel} onPress={remove}>\n  <TrashIcon accessible={false} />\n</Pressable>',
  "m05-v4-01":
    "try { await submit(values); reset() }\ncatch (error) { setError(error); emailRef.current?.focus() }",
  "m06-v3-01":
    "const space = { compact: unit * 2, regular: unit * 3 }\nconst styles = StyleSheet.create({card: {padding: space.regular}})",
  "m06-v3-02":
    '<View style={{position:"relative",width:48}}>\n  <Avatar />\n  <View style={{position:"absolute",right:0,top:0,width:12,height:12}} />\n</View>',
  "m06-l15": "<Text style={{flexShrink: 1, paddingVertical: 6}}>{error}</Text>",
  "m06-l16":
    'const dark = useColorScheme() === "dark"\nconst surface = dark ? "#171a2b" : "#fff"',
  "m06-l17":
    "<View style={{paddingStart:16, paddingEnd:8}}>\n  <Text>{orderId}</Text>\n</View>",
  "m06-l18":
    '<Pressable style={{minWidth:48,minHeight:48,alignItems:"center",justifyContent:"center"}} onPress={close} accessibilityLabel="Close" accessibilityRole="button">\n  <CloseIcon />\n</Pressable>',
  "m06-v3-03":
    "const {width} = useWindowDimensions()\nconst columns = Math.max(1, Math.floor((width - 32) / 180))",
  "m07-l01": "app/\n  _layout.tsx\n  index.tsx\nlib/\n  formatPrice.ts",
  "m07-l02":
    "app/(tabs)/_layout.tsx\napp/(tabs)/orders/_layout.tsx\napp/(tabs)/orders/index.tsx\napp/(tabs)/orders/[id].tsx",
  "m07-l03":
    'const {id} = useLocalSearchParams()\nif (typeof id !== "string" || !/^[0-9]+$/.test(id)) return <InvalidLink />\nreturn <Item id={id} />',
  "m07-l04":
    'if (loading) return <Splash />\nreturn session ? <Slot /> : <Redirect href="/login" />',
  "m07-l05": "<CartProvider><Stack /></CartProvider>",
  "m07-l06":
    "set(state => ({settings: {...state.settings, dark: !state.settings.dark}}))",
  "m07-l07":
    'useEffect(() => {\n  const sub = Linking.addEventListener("url", e => handleUrl(e.url))\n  Linking.getInitialURL().then(url => { if (url) handleUrl(url) })\n  return () => sub.remove()\n}, [handleUrl])',
  "m07-l08":
    'const [query, setQuery] = useState("")\nconst price = useStore(s => s.products[id].price)',
  "m07-v3-01": 'router.push("/orders")',
  "m07-v3-02":
    "useFocusEffect(useCallback(() => {\n  camera.start()\n  return () => camera.stop()\n}, [camera]))",
  "m07-v3-03":
    "builder.addCase(loadCart.fulfilled, (state, action) => {\n  state.rows = action.payload\n})",
  "m07-v4-01":
    'app/+not-found.tsx\napp/orders/[id].tsx\nexport function ErrorBoundary({retry}) {\n  return <Button title="Retry" onPress={retry} />\n}',
  "m08-v3-01":
    "const res = await fetch(url)\nif (!res.ok) throw Error(String(res.status))\nreturn res.status === 204 ? null : await res.json()",
  "m08-l18":
    'const apiUrl = process.env.EXPO_PUBLIC_API_URL\nconst response = await fetch(apiUrl + "/catalog")',
  "m08-l14":
    'await fetch(url, {method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name})})',
  "m08-l15":
    'await queryClient.cancelQueries({queryKey:["inbox", userId]})\nqueryClient.removeQueries({queryKey:["inbox",userId]})',
  "m08-l16":
    "if (response.status !== 401) return response\nif (retried) return signOut()\nawait renew()\nreturn send({retried:true})",
  "m08-l19":
    'useQuery({queryKey:["weather", cityId], queryFn:() => weather(cityId)})',
  "m08-l20":
    "const numeric = z.string().trim().min(1).pipe(z.coerce.number().finite())\nconst result = numeric.safeParse(input)",
  "m08-l21":
    "const controller = new AbortController()\nconst timeout = setTimeout(() => controller.abort(), 5000)\ntry { return await fetch(url, {signal:controller.signal}) }\nfinally { clearTimeout(timeout) }",
  "m08-l22":
    "let pending\nfunction renewOnce() {\n  pending ??= renew().finally(() => {pending = undefined})\n  return pending\n}",
  "m08-v3-02": 'await queryClient.invalidateQueries({queryKey:["articles"]})',
  "m08-v3-03":
    "if (!seen.has(message.id)) {\n  seen.add(message.id)\n  append(message)\n}",
  "m08-v3-04":
    "await downloadTo(temp)\nawait validateFile(temp)\nawait moveFile(temp, destination)",
  "m08-v3-05":
    'if (!pendingState || returnedState !== pendingState) throw Error("Unexpected callback")\nawait finishCodeFlowWithPKCE(response)',
  "m08-v4-01":
    "const Envelope = z.object({data:z.array(OrderSchema)})\nreturn Envelope.parse(payload).data",
  "m13-l01":
    "SELECT id FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20",
  "m08-l17":
    'await SecureStore.setItemAsync("session", token)\nconst session = await SecureStore.getItemAsync("session")\nif (!session) return showLogin()',
  "m13-l02":
    "BEGIN TRANSACTION;\nALTER TABLE tasks ADD COLUMN active INTEGER NOT NULL DEFAULT 1;\nPRAGMA user_version = 2;\nCOMMIT;",
  "m13-v3-01":
    "await db.withTransactionAsync(async () => {\n  await debitOrThrow(10)\n  await creditOrThrow(10)\n})",
  "m13-v5-01":
    "CREATE INDEX IF NOT EXISTS orders_user_time ON orders(user_id, created_at DESC);\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE user_id = ? ORDER BY created_at DESC;",
  "m13-v3-03":
    "useEffect(() => {\n  if (hydrated && dirty) scheduleSave(draft)\n}, [hydrated, dirty, draft])",
  "m13-v4-01":
    "if (!online || running || !pending) return\nrunning = true\ntry { await sync() } finally { running = false }",
  "m13-l03":
    "await db.withTransactionAsync(async () => {\n  await saveLocal(edit)\n  await enqueue(edit.id, edit)\n})",
  "m13-v3-02":
    'const result = await fetch(url, {method:"PUT", headers:{"If-Match":etag},body})\nif (result.status === 412) return showConflict()',
  "m09-l01":
    "if (scannerOpen && !permission.granted && permission.canAskAgain) {\n  await requestPermission()\n}",
  "m09-l02":
    "const result = await ImagePicker.launchImageLibraryAsync()\nif (!result.canceled && result.assets?.[0]) setAvatar(result.assets[0].uri)",
  "m09-l03":
    "if (Math.floor(previous/10) !== Math.floor(current/10)) {\n  void Haptics.selectionAsync()\n}",
  "m09-l04":
    "if (oldId) await Notifications.cancelScheduledNotificationAsync(oldId)\nconst id = await Notifications.scheduleNotificationAsync(request)",
  "m09-l05":
    'useEffect(() => {\n  const sub = AppState.addEventListener("change", setStatus)\n  return () => sub.remove()\n}, [])\nuseEffect(() => {\n  if (status !== "active") return\n  const timer = setInterval(refresh, 30000)\n  return () => clearInterval(timer)\n}, [status, refresh])',
  "m09-l06":
    "await unlinkInstallation(userId, installationId)\nawait clearLocalSession()",
  "m09-l07":
    "const result = await Location.requestForegroundPermissionsAsync()\nif (!result.granted) return chooseCity()\nreturn Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Low})",
  "m09-l08":
    "await copyFile(cacheUri, invoiceDocumentUri)\nawait verifyReadable(invoiceDocumentUri)",
  "m09-v3-01":
    "const due = jobs.filter(job => job.deadline <= Date.now())\nfor (const job of due) await runOnce(job.id)",
  "m09-v3-02":
    "useEffect(() => {\n  const player = createPlayer(uri)\n  player.play()\n  return () => player.release()\n}, [uri])",
  "m09-v3-03":
    "if (await Sharing.isAvailableAsync()) {\n  await Sharing.shareAsync(localUri)\n}",
  "m14-v3-01":
    "Animated.timing(offset, {toValue:240, duration:300, easing:Easing.linear, useNativeDriver:true}).start()",
  "m14-l01":
    "const progress = useSharedValue(0)\nconst style = useAnimatedStyle(() => ({opacity:Math.min(1,Math.max(0,progress.value/100))}))",
  "m14-l02":
    "const pan = Gesture.Pan()\n  .onStart(() => {start.value = offset.value})\n  .onUpdate(e => {offset.value = start.value + e.translationX})",
  "m14-v3-02":
    "const pan = Gesture.Pan().onEnd(() => {\n  scheduleOnRN(onComplete, offset.value)\n})",
  "m14-v3-03":
    '<Button title="Delete" onPress={confirmDelete} />\n// Use the same confirmation callback for a completed swipe.',
  "m15-l01":
    "features/checkout/index.ts\nfeatures/checkout/Pay.tsx\nfeatures/checkout/total.ts\nfeatures/checkout/total.test.ts",
  "m15-l02":
    "function Action({label, onPress}) {\n  return <Button title={label} onPress={onPress} />\n}",
  "m15-l03":
    'const endpoint = process.env.EXPO_PUBLIC_API_URL?.trim()\nif (!endpoint) throw Error("Missing API URL")\nconst client = makeClient(new URL(endpoint))',
  "m15-v3-01":
    "function toUser(row) {\n  return {name:row.display_name ?? row.name}\n}",
  "m15-v3-02": "logger.info({status: response.status, duration: elapsedMs})",
  "m15-v3-03": "git diff --stat\ngit diff --ignore-space-change\nnpm test",
  "m15-v5-01": "expect(total([10,20])).toBe(35)\nexpect(total([])).toBe(0)",
  "m10-l01":
    "ProfileScreen → user.name\nHeader → props.name\nNameEditor → local draft",
  "m10-l02":
    "if (loading) return <Spinner />\nif (!user) return <EmptyState />\nreturn <Text>{user.name}</Text>",
  "m10-l03":
    'const request = {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload)}',
  "m10-l04":
    'test.each([[99,99],[100,90],[101,91]])("total for %i", (n,expected) => {\n  expect(total(n)).toBe(expected)\n})',
  "m10-l05":
    'const user = userEvent.setup()\nawait user.press(screen.getByRole("button", {name:"Save"}))\nexpect(await screen.findByText("Saved")).toBeOnTheScreen()',
  "m10-l06":
    '<Profiler id="Feed" onRender={recordCommit}>\n  <Feed items={items} />\n</Profiler>',
  "m10-l07":
    'render(<App />)\nawait user.press(screen.getByRole("button", {name:"Log in"}))\nexpect(await screen.findByText("Home")).toBeOnTheScreen()',
  "m10-l08":
    "useEffect(() => {\n  const subscription = events.subscribe(handle)\n  return () => subscription.remove()\n}, [handle])",
  "m10-l09": "npx eslint .\nnpx tsc --noEmit",
  "m10-v3-01":
    'load.mockResolvedValueOnce({name:"Nora"})\nrender(<Profile />)\nexpect(await screen.findByText("Nora")).toBeOnTheScreen()',
  "m10-v3-02":
    '- assertVisible: "Checkout"\n- tapOn: "Checkout"\n- assertVisible: "Payment"',
  "m10-v3-03":
    "const sorted = [...times].sort((a,b) => a-b)\nconst medianForOddSamples = sorted[Math.floor(sorted.length/2)]",
  "m10-v4-01":
    "adb install old.apk\nREM Open the old build and save a test preference first.\nadb install -r candidate.apk",
  "m11-l01": "npx expo config --type public",
  "m11-l03":
    'const android = {package:dev ? "com.example.lab.dev" : "com.example.lab"}',
  "m11-l02":
    '{"android":{"adaptiveIcon":{"foregroundImage":"./assets/foreground.png","backgroundColor":"#171a2b"}}}',
  "m11-l06":
    "apksigner verify --print-certs installed.apk\napksigner verify --print-certs candidate.apk",
  "m11-l04": "eas build --platform android --profile preview",
  "m11-l05":
    '{"build":{"preview":{"android":{"buildType":"apk"}},"production":{"android":{"buildType":"app-bundle"}}}}',
  "m11-v3-02":
    "const supported = required.every(name => capabilities.includes(name))\nif (!supported) return requireNewBinary()",
  "m11-l07":
    "internal → closed testing → staged rollout\npause if release health deteriorates",
  "m11-l08":
    'deploy:\n  needs: [test, build]\n  runs-on: ubuntu-latest\n  steps:\n    - run: echo "Promote the tested artifact"',
  "m11-l09":
    'const mapPath = "build-" + buildId + ".map"\nawait uploadForBuild(buildId, mapPath)',
  "m11-l10":
    "const undeclared = observed.filter(kind => !declared.includes(kind))",
  "m11-l11":
    "if (schemaVersion > maxReadable) return blockRollback()\nawait verifyRecoveryOnCopy()",
  "m11-v3-01": 'const plugins = [...new Set([...existing, "expo-camera"])]',
  "m11-v3-03": "apkanalyzer manifest permissions candidate.apk",
  "m11-v4-01":
    "const compatible = supportedArchitectures.includes(target)\nif (!compatible) return reportMismatch(target)",
  "m11-v5-01": "gradlew.bat :app:assembleDebug --stacktrace",
  "m11-v5-02":
    'ModuleDefinition {\n  Name("Greeting")\n  Function("hello") { name: String -> "Hello, " + name }\n}',
  "m11-v5-03":
    "const improvement = before > 0\n  ? Math.round(100 * (before - after) / before)\n  : null",
};
