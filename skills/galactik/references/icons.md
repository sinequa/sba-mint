# Icons

The icon catalogue is exported by `@sinequa/galactik` (133 icons). Prefer an existing icon over adding raw SVG. The list below is exhaustive: if a name is not here, the icon does not exist.

Common icons that are **not** in the catalogue, and what to use instead: shield or security (use `lock` or `key`), phone, smartphone or mobile (use `bell` for a push notification, `desktop` for a device), user with a lock (use `user` or `lock`), credit card, calendar grid (use `calendar-day` or `calendar-clock`), warning circle (use `triangle-alert`), cross in a circle (use `circle-x`). When nothing fits, pick the closest existing icon and mention the gap in your report instead of adding raw SVG.

## Usage

```ts
import { Component } from "@angular/core";
import { PlusIcon, TrashIcon } from "@sinequa/galactik";

@Component({
  selector: "add-row",
  imports: [PlusIcon, TrashIcon],
  template: `<button variant="secondary"><plus-icon /> Add</button>
             <button variant="tertiary" [iconOnly]="true" aria-label="Delete"><trash-icon /></button>`,
})
export class AddRow {}
```

- Import the class (`TrashIcon`). The `...IconComponent` aliases are deprecated.
- Selectors: every icon answers to four forms, for example `trash`, `trash-icon`, `Trash`, `TrashIcon`. Exception: `ellipsis` only answers to `ellipsis-icon`, `EllipsisIcon`, `ellipsisicon`. `file-html` is `FileHTML` / `FileHTMLIcon` (class `FileHTMLIcon`).
- The only input is `class`, except: `solid` (boolean, filled variant) on `bookmark`, `star`, `thumbs-down`, `thumbs-up`; `orientation` (`horizontal` default | `vertical`) on `ellipsis`.
- Default size is 16px (`width`/`height` attributes). Override with a Tailwind class (`class="size-6"`) or from the container (`[&_svg:not([class*=size-])]:size-(--icon-xs)`). Icons are `aria-hidden`: the surrounding control carries the accessible name.
- Icons inside a `<button>` keep their own size: they do not scale with the button `size`.
- Colour follows `currentColor`: set the colour with a text token on the parent.
- Loading: `spinner` and `loading-circle` (no dedicated spinner component).

## Catalogue (kebab-case selector, class)

`arrow-down-za` (`ArrowDownZaIcon`), `arrow-down` (`ArrowDownIcon`), `arrow-left` (`ArrowLeftIcon`), `arrow-right-from-bracket` (`ArrowRightFromBracketIcon`), `arrow-right` (`ArrowRightIcon`), `arrow-up-az` (`ArrowUpAzIcon`), `arrow-up-right-from-square` (`ArrowUpRightFromSquareIcon`), `arrow-up` (`ArrowUpIcon`), `arrows-maximize` (`ArrowsMaximizeIcon`), `award` (`AwardIcon`), `bars` (`BarsIcon`), `bell-slash` (`BellSlashIcon`), `bell` (`BellIcon`), `bookmark` (`BookmarkIcon`), `building` (`BuildingIcon`), `calendar-clock` (`CalendarClockIcon`), `calendar-day` (`CalendarDayIcon`), `chat-plus` (`ChatPlusIcon`), `check` (`CheckIcon`), `chevron-down` (`ChevronDownIcon`), `chevron-left` (`ChevronLeftIcon`), `chevron-right` (`ChevronRightIcon`), `chevron-up` (`ChevronUpIcon`), `chevrons-left` (`ChevronsLeftIcon`), `chevrons-right` (`ChevronsRightIcon`), `circle-check` (`CircleCheckIcon`), `circle-x` (`CircleXIcon`), `clipboard` (`ClipboardIcon`), `clock` (`ClockIcon`), `cog` (`CogIcon`), `comment` (`CommentIcon`), `comments` (`CommentsIcon`), `debug` (`DebugIcon`), `desktop` (`DesktopIcon`), `download` (`DownloadIcon`), `edit` (`EditIcon`), `ellipsis-vertical` (`EllipsisVerticalIcon`), `ellipsis` (`EllipsisIcon`), `envelope` (`EnvelopeIcon`), `external-link` (`ExternalLinkIcon`), `eye-slash` (`EyeSlashIcon`), `eye` (`EyeIcon`), `file-html` (`FileHTMLIcon`), `file-magnifying-glass` (`FileMagnifyingGlassIcon`), `file-output` (`FileOutputIcon`), `file-search` (`FileSearchIcon`), `file-spreadsheet` (`FileSpreadsheetIcon`), `file-text` (`FileTextIcon`), `file` (`FileIcon`), `files` (`FilesIcon`), `filter-x` (`FilterXIcon`), `filter` (`FilterIcon`), `flag-english` (`FlagEnglishIcon`), `flag-french` (`FlagFrenchIcon`), `flag-german` (`FlagGermanIcon`), `flashlight` (`FlashlightIcon`), `folder-open` (`FolderOpenIcon`), `folder` (`FolderIcon`), `frown` (`FrownIcon`), `gear` (`GearIcon`), `git-fork` (`GitForkIcon`), `globe` (`GlobeIcon`), `grid` (`GridIcon`), `grip-vertical` (`GripVerticalIcon`), `highlighter` (`HighlighterIcon`), `history` (`HistoryIcon`), `home` (`HomeIcon`), `house` (`HouseIcon`), `image` (`ImageIcon`), `inbox` (`InboxIcon`), `info-circle` (`InfoCircleIcon`), `key` (`KeyIcon`), `keyboard` (`KeyboardIcon`), `language` (`LanguageIcon`), `lightbulb-slash` (`LightbulbSlashIcon`), `lightbulb` (`LightbulbIcon`), `link` (`LinkIcon`), `list-filter` (`ListFilterIcon`), `list` (`ListIcon`), `loading-circle` (`LoadingCircleIcon`), `lock` (`LockIcon`), `magnifying-glass-minus` (`MagnifyingGlassMinusIcon`), `magnifying-glass-plus` (`MagnifyingGlassPlusIcon`), `magnifying-glass` (`MagnifyingGlassIcon`), `map-pin` (`MapPinIcon`), `minus` (`MinusIcon`), `moon` (`MoonIcon`), `new-chat` (`NewChatIcon`), `palette` (`PaletteIcon`), `panel-left` (`PanelLeftIcon`), `panel-right` (`PanelRightIcon`), `paperclip` (`PaperclipIcon`), `pen-to-square` (`PenToSquareIcon`), `plus` (`PlusIcon`), `presentation` (`PresentationIcon`), `question-circle` (`QuestionCircleIcon`), `question` (`QuestionIcon`), `refresh` (`RefreshIcon`), `robot` (`RobotIcon`), `rotate` (`RotateIcon`), `save` (`SaveIcon`), `search` (`SearchIcon`), `send-horizontal` (`SendHorizontalIcon`), `send` (`SendIcon`), `slash` (`SlashIcon`), `sliders` (`SlidersIcon`), `sparkles` (`SparklesIcon`), `spinner` (`SpinnerIcon`), `square-check-big` (`SquareCheckBigIcon`), `square-check` (`SquareCheckIcon`), `square-minus` (`SquareMinusIcon`), `square-pen` (`SquarePenIcon`), `square` (`SquareIcon`), `star` (`StarIcon`), `sun-bright` (`SunBrightIcon`), `sync` (`SyncIcon`), `tag` (`TagIcon`), `tags` (`TagsIcon`), `thumbs-down` (`ThumbsDownIcon`), `thumbs-up` (`ThumbsUpIcon`), `toggle-left` (`ToggleLeftIcon`), `toggle-right` (`ToggleRightIcon`), `trash-can` (`TrashCanIcon`), `trash` (`TrashIcon`), `triangle-alert` (`TriangleAlertIcon`), `type` (`TypeIcon`), `undo` (`UndoIcon`), `upload` (`UploadIcon`), `user-round` (`UserRoundIcon`), `user-secret` (`UserSecretIcon`), `user` (`UserIcon`), `video` (`VideoIcon`), `x-mark` (`XMarkIcon`)
