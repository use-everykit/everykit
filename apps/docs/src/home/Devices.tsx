import { useState, type FC } from 'react';

import { Icon, Text, type IconName } from '@everykit/ui';

import { addressOf } from '@/catalog';

import { AndroidPhone, Browser, Iphone, Laptop, Television, Watch } from './deviceDrawings';

type Device = 'tv' | 'laptop' | 'browser' | 'iphone' | 'android' | 'watch';

interface PlatformLink {
  readonly name: string;
  readonly path: string;
  readonly icon: IconName;
  readonly device: Device;
}

/** From the back to the front. */
const DEVICES: readonly { readonly device: Device; readonly Drawing: FC }[] = [
  { device: 'tv', Drawing: Television },
  { device: 'laptop', Drawing: Laptop },
  { device: 'browser', Drawing: Browser },
  { device: 'iphone', Drawing: Iphone },
  { device: 'android', Drawing: AndroidPhone },
  { device: 'watch', Drawing: Watch },
];

const PLATFORM_LINKS: readonly PlatformLink[] = [
  { name: 'Android', path: '/platforms/android', icon: 'phone-device', device: 'android' },
  { name: 'iPhone and iPad', path: '/platforms/ios', icon: 'tablet', device: 'iphone' },
  { name: 'Web', path: '/platforms/web', icon: 'globe', device: 'browser' },
  {
    name: 'Windows and Linux',
    path: '/platforms/windows-and-linux',
    icon: 'desktop',
    device: 'laptop',
  },
  { name: 'Mac', path: '/platforms/mac', icon: 'laptop', device: 'laptop' },
  { name: 'Android TV', path: '/platforms/android-tv', icon: 'tv', device: 'tv' },
  { name: 'Apple TV', path: '/platforms/apple-tv', icon: 'tv', device: 'tv' },
  { name: 'Wear OS', path: '/platforms/wear-os', icon: 'watch', device: 'watch' },
];

/** All platforms in one picture. A link lifts its device. */
const Devices: FC = () => {
  const [lifted, setLifted] = useState<Device>();

  return (
    <div className="devices">
      <svg
        viewBox="0 0 680 540"
        role="img"
        aria-label="The same music player on a TV, a laptop, a web page, an iPhone, an Android phone and a watch"
      >
        <circle cx={340} cy={250} r={248} fill="var(--accent)" opacity={0.55} />
        <path
          d="M0 420q57-22 113 0t113 0 114 0 113 0 113 0 114 0v84q0 36-36 36H36q-36 0-36-36z"
          fill="var(--tint)"
        />
        {DEVICES.map(({ device, Drawing }) => (
          <g key={device} className="device" data-lifted={device === lifted}>
            <Drawing />
          </g>
        ))}
      </svg>
      <ul className="platforms" aria-label="Platforms">
        {PLATFORM_LINKS.map(({ name, path, icon, device }) => (
          <li key={path}>
            <a
              href={addressOf(path)}
              onMouseEnter={() => setLifted(device)}
              onMouseLeave={() => setLifted(undefined)}
              onFocus={() => setLifted(device)}
              onBlur={() => setLifted(undefined)}
            >
              <Icon name={icon} size={20} color="onTint" />
              <Text variant="small" weight="semibold" color="onTint">
                {name}
              </Text>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export { Devices };
