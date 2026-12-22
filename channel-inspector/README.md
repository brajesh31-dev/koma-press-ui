# Channel Inspector

Choose red, green, blue or alpha channel of locally decoded image, copy each selected byte into all three RGB output channels and set output alpha to 255. Min/max/mean are computed from all decoded pixels. PNG export contains the actual grayscale plane. Source signature checked (8 MB/4 MP limit); invalid files preserve previous result. RGB byte values are decoder/canvas values, not original compressed bytes. `extractChannel(rgba,channel)` returns the opaque channel plane plus stats. `mountChannelInspector(root)` exposes state/destroy and emits `koma-channel-inspector`. No upload or remote dependencies.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-channel-inspector` (not staged or published). Verify via `node verify.cjs` and local `npm pack ./channel-inspector`.
