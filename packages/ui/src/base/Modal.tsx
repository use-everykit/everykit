import { Fragment } from 'react';
import { Modal } from 'react-native';

/** Modals are windows of their own here. The Mac draws them inside the page, see Modal.macos.tsx. */
const ModalProvider: typeof Fragment = Fragment;
const ModalOutlet: typeof Fragment = Fragment;

export { Modal, ModalOutlet, ModalProvider };
