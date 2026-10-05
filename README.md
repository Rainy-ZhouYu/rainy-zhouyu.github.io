# Academic Homepage

## Publish on GitHub Pages

Upload the contents of this folder to the root of the `Rainy-ZhouYu/rainy-zhouyu.github.io` repository. In Settings → Pages, choose **Deploy from a branch**, **main**, and **/(root)**, then save.

## Edit content

- `_pages/about.md`: biography, research interests, education, projects, awards, and service.
- `_data/publications.yml`: the 13 displayed papers and three selected publications.
- `_data/navigation.yml`: navigation links.
- `_includes/author-profile.html`: portrait and contact links.
- `assets/css/homepage.css`: layout and typography.
- `images/`: profile portrait, original paper figures, and official university emblems.

## Local build

Install the Bundler version in `Gemfile.lock`, then run:

```sh
bundle install
bundle exec jekyll serve
```
