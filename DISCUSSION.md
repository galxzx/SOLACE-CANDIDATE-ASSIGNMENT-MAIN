# TODOS

## General
- Add test coverage

## UI
- Add an Error boundary component and wrap components in page.tsx in the error boundary
- Use advocate id instead of index for key in advocate list to reduce re-renders
- Add autocomplete to the search component with debounce
- cache query results to prevent repeat queries, especially important for autocomplete
- add retry logic with random/exponential slow down on api calls
- do an error handling audit

## API
- Add rate limiting
- Add circuit breaker with exponential retries on db connection
- Audit advocates query and look for ways to optimize
- When DB is large enough consider inverted indexing (GIST)
- Better organize type defs and avoid duplication
- ensure type change from bigint to string for phone number and seeding was effective 
