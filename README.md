Reproduce steps:

1. Place a large image (e.g. 4096x4096) in the `app` folder, named `example.jpg`.
2. Run the Next.js application using `next dev`.
3. Open the application in a web browser.
4. Use browser developer tools to simulate 4096px width viewport.
5. Observe the network requests.
6. Increase the viewport width by 1px continuously and quickly.
7. Sometimes, the request will be cancelled which is expected.
8. However, after cancelling, refetching the image sometimes will result int a pending request that never resolves.
