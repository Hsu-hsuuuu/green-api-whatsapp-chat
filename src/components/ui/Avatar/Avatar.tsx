import type { FC } from 'react';

import { Circle } from './Avatar.styled';

interface IAvatar {
  phone: string;
}

export const Avatar: FC<IAvatar> = ({ phone }) => (
  <Circle aria-hidden="true" $tone={Number(phone.slice(-2)) % 4}>
    {phone.slice(-2)}
  </Circle>
);
