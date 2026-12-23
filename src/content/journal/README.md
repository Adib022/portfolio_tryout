<!-- This file is ignored by the site. -->
# Journal entries

Published entries appear at `/#/journal/<file-name>`. The site skips this README and entries marked `sample: true`. The Journal menu and homepage preview appear when the first entry is published. Start each file with a front-matter block:

```
---
title: Your title
date: 2026-12-01
category: Essay            # Essay | Travel | Technical | Notes
excerpt: One or two sentences shown on the journal index.
cover: /images/journal/your-image.jpg   # optional
coverAlt: Description of the image       # optional
featured: true             # optional – shown as the lead story
sample: true               # remove once it's a real entry
---
```

Then write the article in Markdown below it.
