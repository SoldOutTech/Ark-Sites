"use client";

import React from "react";
import { types, Link, Image, Text } from "react-bricks/frontend";

interface PhotoGridItemProps {
  backgroundImage: types.IImageSource;
  backgroundImageFadeEnabled: boolean;
  title: string;
  href: string;
  mosaicFit?: keyof typeof mosaicImageClasses;
  mosaic?: boolean;
  bottomLeft?: boolean;
}

const mosaicImageClasses = {
  portrait: "object-cover object-[50%_20%]",
  center: "object-cover",
  left: "object-cover object-left",
  right: "object-cover object-right",
  contain: "object-contain",
};

const PhotoGridItem: types.Brick<PhotoGridItemProps> = ({
  backgroundImageFadeEnabled,
  href,
  mosaic,
  mosaicFit = "portrait",
  bottomLeft,
}) => (
  <div
    className={`flex cursor-pointer overflow-hidden ${
      mosaic ? "absolute inset-0 bg-black" : "relative"
    }`}
  >
    <Link
      className={`group flex flex-col justify-center items-center focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-white ${
        mosaic || bottomLeft ? "w-full [container-type:inline-size]" : ""
      }`}
      href={href}
      target="_blank"
    >
      <div
        className={`absolute z-10 ${
          bottomLeft ? "bottom-0 left-0 w-full p-[6%] text-left" : "text-center"
        }`}
      >
        <Text
          propName="title"
          placeholder="Title..."
          renderBlock={({ children }) => (
            <h2
              className={`text-white ${
                mosaic || bottomLeft
                  ? "font-extrabold text-[clamp(14px,8.5cqw,56px)] leading-none tracking-tight [overflow-wrap:anywhere]"
                  : "font-bold text-4xl"
              }`}
            >
              {children}
            </h2>
          )}
        />
      </div>

      {backgroundImageFadeEnabled && (
        <div
          className={`absolute inset-0 z-[1] pointer-events-none ${
            bottomLeft
              ? "bg-gradient-to-t from-black/85 via-black/10 to-transparent"
              : "bg-black opacity-40"
          }`}
        />
      )}
      <Image
        propName="backgroundImage"
        aspectRatio={1}
        imageClassName={
          mosaic
            ? `absolute inset-0 h-full w-full ${mosaicImageClasses[mosaicFit]} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105`
            : "z-0 object-cover aspect-square transition-all duration-500 hover:scale-110"
        }
        alt=""
      />
    </Link>
  </div>
);

PhotoGridItem.schema = {
  name: "photo-grid-item",
  label: "Photo Grid Item",
  category: "ark-ui",
  hideFromAddMenu: true,
  // Defaults when a new brick is added
  getDefaultProps: () => ({
    title: "Title",
    backgroundImageFadeEnabled: true,
    backgroundImage: {
      hashId: "JOkxD0uatJr782j",
      src: "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/original/yekTTlRysGsxkTF.webp",
      srcSet:
        "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-1600.webp 1600w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-1200.webp 1200w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-800.webp 800w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-400.webp 400w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-200.webp 200w",
      type: "image/webp",
      placeholderSrc:
        "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/placeholder/yekTTlRysGsxkTF.jpg",
      fallbackSrc:
        "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/original/yekTTlRysGsxkTF.jpeg",
      fallbackSrcSet:
        "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-1600.jpeg 1600w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-1200.jpeg 1200w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-800.jpeg 800w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-400.jpeg 400w,\nhttps://assets.reactbricks.com/k_nYc5liEhSJoo6/images/src_set/yekTTlRysGsxkTF-200.jpeg 200w",
      fallbackType: "image/jpeg",
      height: 3648,
      width: 5472,
      alt: "",
      seoName: "wembley-choir-concert",
      crop: {
        x: 0,
        y: 0,
        width: 5472,
        height: 3648,
      },
      transform: {
        rotate: 0,
        flip: {
          horizontal: false,
          vertical: false,
        },
      },
    },
  }),
  sideEditProps: [
    {
      name: "backgroundImage",
      label: "Background Image",
      type: types.SideEditPropType.Image,
    },
    {
      name: "mosaicFit",
      label: "Mosaic Image Fit",
      type: types.SideEditPropType.Select,
      selectOptions: {
        display: types.OptionsDisplay.Select,
        options: [
          { value: "portrait", label: "Fill • Prefer Top" },
          { value: "center", label: "Fill • Centre" },
          { value: "left", label: "Fill • Left" },
          { value: "right", label: "Fill • Right" },
          { value: "contain", label: "Show Full Image" },
        ],
      },
    },
    // Background Image Fade
    {
      name: "backgroundImageFadeEnabled",
      label: "Background Image Fade",
      type: types.SideEditPropType.Boolean,
    },
    {
      name: "href",
      label: "Link",
      type: types.SideEditPropType.Text,
    },
  ],
};

export default PhotoGridItem;
