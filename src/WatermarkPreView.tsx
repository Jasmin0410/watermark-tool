import { useState, useRef } from "react";
import type Konva from "konva";
import { Stage, Layer, Image, Text, Group } from "react-konva";
import styled from "styled-components";
import WatermarkSetting from "./WatermarkSetting";

const PreViewContainer = styled.div`
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 0;
`;

type WatermarkPreViewProps = {
  image: HTMLImageElement;
  onDelete: () => void;
};

export default function WatermarkPreView({
  image,
  onDelete,
}: WatermarkPreViewProps) {
  const stageRef = useRef<Konva.Stage | null>(null);
  const [text, setText] = useState("Watermark");
  const [opacity, setOpacity] = useState(0.5);
  const [fontSize, setFontSize] = useState(20);

  const width = image.width * 0.8;
  const height = image.height * 0.8;
  const preViewWidth = Math.min(width, 800);
  const preViewHeight = (height / width) * preViewWidth;
  const positions: Array<{ x: number; y: number }> = [];
  for (let x = -220; x < preViewWidth + 220; x += 180) {
    for (let y = -140; y < preViewHeight + 140; y += 120) {
      positions.push({ x, y });
    }
  }

  return (
    <PreViewContainer>
      <WatermarkSetting
        stageRef={stageRef}
        image={image}
        watermarkText={text}
        opacity={opacity}
        fontSize={fontSize}
        setText={setText}
        setOpacity={setOpacity}
        setFontSize={setFontSize}
        onDelete={onDelete}
      />
      <Stage
        ref={stageRef}
        width={preViewWidth}
        height={preViewHeight}
        style={{ border: "1px solid #ccc" }}
      >
        <Layer>
          <Image image={image} width={preViewWidth} height={preViewHeight} />
          <Group>
            {positions.map(function (pos, i) {
              return (
                <Text
                  key={i}
                  x={pos.x}
                  y={pos.y}
                  text={text}
                  fontSize={fontSize}
                  fontFamily="Arial"
                  fill="white"
                  opacity={opacity}
                  rotation={-30}
                />
              );
            })}
          </Group>
        </Layer>
      </Stage>
    </PreViewContainer>
  );
}
