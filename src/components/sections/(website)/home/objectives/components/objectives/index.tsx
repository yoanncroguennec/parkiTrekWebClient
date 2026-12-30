import {
  Eyebrow,
  CardArrow,
  CardDescription,
  CardFooter,
  CardTitle,
  Content,
  IconWrapper,
  ImageOverlay,
  ImageWrapper,
  Number,
  ObjectiveCard,
  ObjectiveImage,
  ObjectivesList,
} from './Objectives.Styles';
import { MdArrowOutward } from 'react-icons/md';
import type { Objective } from '../../data/objectives.data';

type Props = {
  objectives: readonly Objective[];
};

export default function Objectives({ objectives }: Props) {
  return (
    <ObjectivesList>
      {objectives.map((objective) => {
        const Icon = objective.icon;

        return (
          <ObjectiveCard key={objective.number}>
            <ImageWrapper>
              <ObjectiveImage
                className="objective-image"
                src={objective.image}
                alt={objective.title}
              />

              <ImageOverlay />
            </ImageWrapper>

            <Number className="objective-number">{objective.number}</Number>

            <IconWrapper className="objective-icon">
              <Icon />
            </IconWrapper>

            <Content className="objective-content">
              <CardFooter>
                <Eyebrow>AXE {objective.number}</Eyebrow>

                <CardArrow className="objective-arrow">
                  <MdArrowOutward />
                </CardArrow>
              </CardFooter>

              <CardTitle>{objective.title}</CardTitle>

              <CardDescription>{objective.description}</CardDescription>
            </Content>
          </ObjectiveCard>
        );
      })}
    </ObjectivesList>
  );
}
