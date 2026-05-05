/* Icons — minimal stroke set, 24x24 viewBox, currentColor */

const Icon = ({ d, size = 24, fill = "none", stroke = 1.75, children, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}
       shapeRendering="geometricPrecision">
    {d ? <path d={d} /> : children}
  </svg>
);

const IconHome = (p) => (
  <Icon {...p}>
    <path d="M3 12 L12 4 L21 12" />
    <path d="M5 10 V20 H19 V10" />
  </Icon>
);

const IconLearn = (p) => (
  <Icon {...p}>
    <path d="M4 5 H16 a3 3 0 0 1 3 3 V20 H7 a3 3 0 0 1 -3 -3 V5z" />
    <path d="M4 17 a3 3 0 0 1 3 -3 H19" />
  </Icon>
);

const IconPulse = (p) => (
  <Icon {...p}>
    <path d="M3 12 H7 L9 6 L13 18 L15 12 H21" />
  </Icon>
);

const IconMap = (p) => (
  <Icon {...p}>
    <path d="M9 4 L3 6 V20 L9 18 L15 20 L21 18 V4 L15 6 Z" />
    <path d="M9 4 V18" />
    <path d="M15 6 V20" />
  </Icon>
);

const IconUser = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21 a8 8 0 0 1 16 0" />
  </Icon>
);

const IconChevron = (p) => (
  <Icon {...p}>
    <path d="M9 6 L15 12 L9 18" />
  </Icon>
);

const IconChevronLeft = (p) => (
  <Icon {...p}>
    <path d="M15 6 L9 12 L15 18" />
  </Icon>
);

const IconClose = (p) => (
  <Icon {...p}>
    <path d="M6 6 L18 18 M18 6 L6 18" />
  </Icon>
);

const IconPlay = (p) => (
  <Icon {...p} fill="currentColor" stroke={0}>
    <path d="M7 5 V19 L20 12 Z" />
  </Icon>
);

const IconCheck = (p) => (
  <Icon {...p}>
    <path d="M5 12 L10 17 L19 7" />
  </Icon>
);

const IconLock = (p) => (
  <Icon {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11 V7 a4 4 0 0 1 8 0 V11" />
  </Icon>
);

const IconStar = (p) => (
  <Icon {...p} fill="currentColor" stroke={0}>
    <path d="M12 3 L14.6 9 L21 9.7 L16 14 L17.5 20.3 L12 17 L6.5 20.3 L8 14 L3 9.7 L9.4 9 Z" />
  </Icon>
);

const IconFlame = (p) => (
  <Icon {...p} fill="currentColor" stroke={0}>
    <path d="M12 2 C13 6 17 7 17 12 a5 5 0 0 1 -10 0 C7 9 9 8 9 5 C10 7 12 7 12 2 Z" />
  </Icon>
);

const IconHeart = (p) => (
  <Icon {...p} fill="currentColor" stroke={0}>
    <path d="M12 21 C5 16 2 12 2 8 a5 5 0 0 1 10 -2 a5 5 0 0 1 10 2 C22 12 19 16 12 21 Z" />
  </Icon>
);

const IconPhone = (p) => (
  <Icon {...p}>
    <path d="M5 4 H9 L11 9 L8.5 11 a11 11 0 0 0 4.5 4.5 L15 13 L20 15 V19 a2 2 0 0 1 -2 2 A16 16 0 0 1 3 6 a2 2 0 0 1 2 -2 Z" />
  </Icon>
);

const IconBolt = (p) => (
  <Icon {...p} fill="currentColor" stroke={0}>
    <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" />
  </Icon>
);

const IconAED = (p) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M8 12 H10 L11 9 L13 15 L14 12 H16" />
  </Icon>
);

const IconNav = (p) => (
  <Icon {...p}>
    <path d="M12 2 L20 22 L12 18 L4 22 Z" />
  </Icon>
);

const IconMic = (p) => (
  <Icon {...p}>
    <rect x="9" y="3" width="6" height="12" rx="3" />
    <path d="M5 11 a7 7 0 0 0 14 0" />
    <path d="M12 18 V22" />
  </Icon>
);

const IconClock = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7 V12 L15 14" />
  </Icon>
);

const IconShield = (p) => (
  <Icon {...p}>
    <path d="M12 3 L20 6 V12 C20 17 16 20 12 21 C8 20 4 17 4 12 V6 Z" />
  </Icon>
);

const IconArrow = (p) => (
  <Icon {...p}>
    <path d="M5 12 H19 M13 6 L19 12 L13 18" />
  </Icon>
);

const IconTarget = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </Icon>
);

const IconShare = (p) => (
  <Icon {...p}>
    <path d="M12 4 V15 M8 8 L12 4 L16 8" />
    <path d="M5 13 V20 H19 V13" />
  </Icon>
);

const IconCoach = (p) => (
  <Icon {...p}>
    <path d="M5 5 H17 a3 3 0 0 1 3 3 V14 a3 3 0 0 1 -3 3 H10 L6 21 V17 H5 a2 2 0 0 1 -2 -2 V7 a2 2 0 0 1 2 -2 z" />
    <circle cx="9"  cy="11" r="0.6" fill="currentColor"/>
    <circle cx="13" cy="11" r="0.6" fill="currentColor"/>
    <circle cx="17" cy="11" r="0.6" fill="currentColor"/>
  </Icon>
);

const IconMore = (p) => (
  <Icon {...p}>
    <circle cx="6"  cy="12" r="1.4" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>
    <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/>
  </Icon>
);

Object.assign(window, {
  Icon,
  IconHome, IconLearn, IconPulse, IconMap, IconUser,
  IconChevron, IconChevronLeft, IconClose, IconPlay, IconCheck,
  IconLock, IconStar, IconFlame, IconHeart, IconPhone, IconBolt,
  IconAED, IconNav, IconMic, IconClock, IconShield, IconArrow,
  IconTarget, IconShare, IconCoach, IconMore
});
