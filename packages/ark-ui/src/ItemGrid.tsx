"use client";

import React from "react";
import { Image, Repeater, types } from "react-bricks/frontend";
import { ScrollParallax } from "react-just-parallax";
import { ArKUIColours } from "./colors";
import { HeaderText, HeaderLevel } from "./Components/Text";
import {
  GradientFadeOverlay,
  GradientOverlayPosition,
} from "./Components/GradientOverlay";
import blockNames from "./blockNames";

interface ItemGridProps {
  // Text
  backgroundTitleText: string;
  showBackgroundTitleText: boolean;

  // Image
  blackAndWhite: boolean;
  backgroundImageFadeEnabled: boolean;
  backgroundImage: types.IImageSource;
  backgroundImageParallaxEnabled: boolean;
  backgroundImageParallaxStrength: number;

  // Gradient Overlay
  topGradientEndColour: types.IColor;
  bottomGradientEndColour: types.IColor;

  // Layout
  layoutStyle?: "classic" | "mosaic";
  titlePosition?: "auto" | "center" | "bottom-left";
  maxNumOfCols: string;
  headerTextAlignment: HeaderTextAlignment;
}

// Enum controlling the alignment of the header text
enum HeaderTextAlignment {
  left = "left",
  center = "center",
  right = "right",
}

// Converts the HeaderTextAlignment into a class specifying the flex box alignment
const getHeaderAlignmentClass = (alignment: HeaderTextAlignment) => {
  switch (alignment) {
    case HeaderTextAlignment.left:
      return "items-start";
    case HeaderTextAlignment.center:
      return "items-center";
    case HeaderTextAlignment.right:
      return "items-end";
  }
};

// Each trio fills two rows on phones and one row on desktop.
// Alternate the desktop feature and fill incomplete final rows.
function renderMosaicTile(
  item: React.ReactElement,
  index: number,
  count: number,
) {
  const groupSize = Math.min(3, count - (index - (index % 3)));
  const featured = index % 6 === 0 || index % 6 === 5;

  return (
    <div
      key={item.key ?? index}
      className={`relative min-w-0 lg:aspect-auto ${
        index % 3 === 0 || groupSize < 3
          ? "col-span-2 aspect-[4/3]"
          : "aspect-[4/5]"
      } ${groupSize === 1 ? "lg:col-span-4" : groupSize === 2 || featured ? "lg:col-span-2" : "lg:col-span-1"}`}
    >
      {item}
    </div>
  );
}

const ItemGrid: types.Brick<ItemGridProps> = ({
  showBackgroundTitleText,
  backgroundTitleText,
  backgroundImage,
  backgroundImageFadeEnabled,
  backgroundImageParallaxEnabled,
  backgroundImageParallaxStrength,

  // Gradient overlay
  topGradientEndColour,
  bottomGradientEndColour,

  // Layout
  layoutStyle = "classic",
  titlePosition = "auto",
  maxNumOfCols,
  headerTextAlignment = HeaderTextAlignment.left,
}) => {
  const mosaic = layoutStyle === "mosaic";
  const bottomLeft =
    titlePosition === "auto" ? mosaic : titlePosition === "bottom-left";
  const classicGrid = `grid grid-cols-1 md:grid-cols-2 ${maxNumOfCols ?? "xl:grid-cols-3"} gap-4`;

  return (
    <div
      className={`relative text-center flex-col flex align-baseline content-center items-center bg-backgroundBlack min-h-screen overflow-y-hidden`}
    >
      {/* Gradient Overlays */}
      <GradientFadeOverlay
        zIndex={10}
        direction={GradientOverlayPosition.top}
        tailwindColour={topGradientEndColour.color}
      />
      <GradientFadeOverlay
        zIndex={10}
        direction={GradientOverlayPosition.bottom}
        tailwindColour={bottomGradientEndColour.color}
      />

      <div
        className={`mr-auto mb-auto z-10 flex flex-col w-full justify-center ${
          mosaic ? "py-10 lg:py-20" : "p-10 lg:p-20"
        }`}
      >
        <div
          className={`flex flex-col ${mosaic ? "px-5 lg:px-20" : ""} ${getHeaderAlignmentClass(
            headerTextAlignment,
          )}`}
        >
          <HeaderText
            showBackgroundTitleText={showBackgroundTitleText}
            backgroundTitleText={backgroundTitleText}
            propName="title"
            placeholder="Title Here..."
            headerLevel={HeaderLevel.h2}
            textColour={ArKUIColours.WHITE.value}
          />
          <HeaderText
            showBackgroundTitleText={showBackgroundTitleText}
            backgroundTitleText={backgroundTitleText}
            propName="subheader"
            placeholder="Subheader Here..."
            headerLevel={HeaderLevel.h3}
            textColour={ArKUIColours.WHITE.value}
          />
        </div>

        <div
          className={`relative z-10 mx-auto mt-10 max-w-screen-2xl ${
            mosaic
              ? "w-full"
              : bottomLeft
                ? `w-full ${classicGrid}`
                : classicGrid
          }`}
        >
          <Repeater
            propName="photoGridItems"
            itemProps={{ mosaic, bottomLeft }}
            renderWrapper={
              mosaic
                ? (items) => (
                    <div className="grid grid-cols-2 gap-[3px] lg:grid-cols-4 lg:auto-rows-[min(31vw,476px)]">
                      {items}
                    </div>
                  )
                : undefined
            }
            renderItemWrapper={mosaic ? renderMosaicTile : undefined}
          />
          <Repeater
            propName="profileGridItems"
            renderWrapper={
              mosaic
                ? (items) => <div className={classicGrid}>{items}</div>
                : undefined
            }
          />
        </div>
      </div>

      {/* Background Image Gradient Overlay */}
      <div
        className={`${
          backgroundImageFadeEnabled
            ? " bg-black/50 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/60 lg:to-transparent"
            : ""
        } absolute z-[1] w-full h-full`}
      ></div>

      <ScrollParallax
        zIndex={0}
        strength={
          backgroundImageParallaxEnabled ? backgroundImageParallaxStrength : 0
        }
        shouldPause
        isAbsolutelyPositioned={true}
      >
        <Image
          source={backgroundImage}
          readonly
          imageClassName="object-cover w-full relative z-0 h-full"
          alt="Background Image"
        />
      </ScrollParallax>
    </div>
  );
};

ItemGrid.schema = {
  name: "linkedPhotoGrid",
  label: "Linked Photo Grid",
  previewImageUrl:
    "https://assets.reactbricks.com/k_nYc5liEhSJoo6/images/master/ZAQhg_JbUdtE3nk.png",
  getDefaultProps: () => ({
    topGradientEndColour: ArKUIColours.TRANSPARENT.value,
    bottomGradientEndColour: ArKUIColours.TRANSPARENT.value,
    backgroundImageFadeEnabled: true,
    layoutStyle: "classic",
    titlePosition: "auto",
    maxNumOfCols: "xl:grid-cols-3",
    headerTextAlignment: HeaderTextAlignment.left,
  }),
  repeaterItems: [
    {
      name: "photoGridItems",
      itemType: blockNames.PhotoGridItem,
      itemLabel: "Photo Grid Item",
      min: 0,
    },
    {
      name: "profileGridItems",
      itemType: blockNames.ProfileGridItem,
      itemLabel: "Profile Grid Item",
      min: 0,
    },
  ],
  // Sidebar Edit controls for props
  sideEditProps: [
    {
      groupName: "Text",
      props: [
        {
          name: "backgroundTitleText",
          label: "Background Title Text",
          type: types.SideEditPropType.Text,
        },
        {
          name: "showBackgroundTitleText",
          label: "Show Background Title Text",
          type: types.SideEditPropType.Boolean,
          helperText:
            "Copies the background title and displays it again on the background with a faded effect.",
        },
        {
          name: "headerTextAlignment",
          label: "Header Text Alignment",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Select,
            options: [
              {
                value: HeaderTextAlignment.left,
                label: "Left",
              },
              {
                value: HeaderTextAlignment.center,
                label: "Center",
              },
              {
                value: HeaderTextAlignment.right,
                label: "Right",
              },
            ],
          },
        },
      ],
    },
    {
      groupName: "Image",
      props: [
        {
          name: "backgroundImage",
          label: "Background Image",
          type: types.SideEditPropType.Image,
        },
        {
          name: "backgroundImageFadeEnabled",
          label: "Background Image Fade",
          type: types.SideEditPropType.Boolean,
        },
        {
          name: "backgroundImageParallaxEnabled",
          label: "Background Image Parallax",
          type: types.SideEditPropType.Boolean,
        },
        {
          name: "backgroundImageParallaxStrength",
          label: "Background Image Parallax Strength (px)",
          type: types.SideEditPropType.Number,
        },
      ],
    },
    {
      groupName: "Gradient",
      props: [
        {
          name: "topGradientEndColour",
          label: "Top Gradient End Colour",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Color,
            options: [
              ArKUIColours.BLACK,
              ArKUIColours.WHITE,
              ArKUIColours.TRANSPARENT,
            ],
          },
        },
        {
          name: "bottomGradientEndColour",
          label: "Bottom Gradient End Colour",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Color,
            options: [
              ArKUIColours.BLACK,
              ArKUIColours.WHITE,
              ArKUIColours.TRANSPARENT,
            ],
          },
        },
      ],
    },
    {
      groupName: "Layout",
      props: [
        {
          name: "layoutStyle",
          label: "Layout Style",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Select,
            options: [
              { value: "classic", label: "Classic Grid" },
              { value: "mosaic", label: "Editorial Mosaic" },
            ],
          },
        },
        {
          name: "titlePosition",
          label: "Photo Title Position",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Select,
            options: [
              { value: "auto", label: "Layout Default" },
              { value: "center", label: "Centre" },
              { value: "bottom-left", label: "Bottom Left" },
            ],
          },
        },
        {
          name: "maxNumOfCols",
          show: (props) => props.layoutStyle !== "mosaic",
          label: "Number of Columns (For Large Screen)",
          type: types.SideEditPropType.Select,
          selectOptions: {
            display: types.OptionsDisplay.Select,
            options: [
              { value: "xl:grid-cols-1", label: "1 Column" },
              { value: "xl:grid-cols-2", label: "2 Columns" },
              { value: "xl:grid-cols-3", label: "3 Columns" },
              { value: "xl:grid-cols-4", label: "4 Columns" },
              { value: "xl:grid-cols-5", label: "5 Columns" },
            ],
          },
        },
      ],
    },
  ],
};

export default ItemGrid;
