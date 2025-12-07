## Bonus - 1.  Machine Coding Interview and Building YouTube
- Youtube videos api url = https://developers.google.com/youtube/v3/docs/videos/list
- create Google_api_key to get the vides (youtube api key auth) : https://console.cloud.google.com/apis/credentials?project=namaste-youtube-480108

- useSearchParams
- .env file 
- VITE_YOUTUBE_VIDEOS_API => VITE_ prefix must be.
- While you are using env key : 
    - import.meta.env.VITE_YOUTUBE_VIDEOS_API


## Bonus - 2. Advance features in YouTube project
- Higher Order functions
- Debouncing :
    - Debouncing is used in search functionalities.
    
    - Typing slow = 200ms
    - Typing fast = 30ms

    Performance :
        - iphone pro max (without debouncing) = 14 letter * 1000 = 14000
        - with debouncing = 3 API calls * 1000 = 3000

    Debouncing with 200ms
        - If differnece between 2 key strokes is < 200ms then decline api call
        - if it > 200ms make an API Call.

- Google search suggestion api : 
    - https://suggestqueries.google.com/complete/search?output=toolbar&hl=en&q=YOURSEARCHTERM

- comments feature
- reddit nested comments search in google (to see feature)

## Bonus-3 Wrapping up YouTube project
- Live chat 
- Infinite scroll
- Pagination

- Challenges in live chat :
    - Get data live (Data layer)
        - There are two ways to handle live data 
            1. WebSockets :
                - It is a two way communication.
                - It's a handsake between server and UI.
                - No regular interval.
                - Example : trading platform (Zerodha), Whatsapp

            2. API (Long) Polling :
                - It is one way communication from server to UI.
                - It's regular interval.
                - Example : Gmail, Cricbuzz, Youtube

    - update the UI (UI layer)

## Bonus - 4. useMemo, useCallback, useRef Hooks
- React official website : https://react.dev/
- Hooks
    - useMemo :
        - It will increase the performance of the app.
        - useMemo is a React Hook that lets you cache the result of a calculation between re-renders.
        - const cachedValue = useMemo(calculateValue, dependencies)

        - nth prime number
    
    - useCallback :
        - useCallback is a React Hook that lets you cache a function definition between re-renders.
        - const cachedFn = useCallback(fn, dependencies)

    - useRef : 
        - useRef is a React Hook that lets you reference a value that’s not needed for rendering.
        - const ref = useRef(initialValue)

- Create Demo component.
- Difference between normal javascript varialbe, state variable and ref variable.
    - let               => let x = 0;
    - state (hooks)     => const [x, setX] = useState(0);
    - ref               => const ref = useRef(0);

✅ Normal variable (let)
    - let x = 0;
    - Re-renders do NOT remember this value.
    - When a React component re-renders, normal variables get reset.
    - Changing this variable does NOT trigger a re-render.
    - Useful only for calculations inside the same render cycle.

✅ State variable (useState)
    - const [x, setX] = useState(0);
    - Value is preserved across re-renders.
    - Updating state using setX() triggers a re-render.
    - Must be updated using setter function.
    - Good for anything that affects the UI.

✅ Ref variable (useRef)
    - const ref = useRef(0);
    - Value is preserved across re-renders.
    - Updating ref.current does NOT trigger re-render.
    - Useful for:
        - storing values across renders without re-rendering
        - DOM access (ref={myRef})
        - hold old values, timers, IDs, sockets, etc.