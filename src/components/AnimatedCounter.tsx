import CountUp from 'react-countup';

interface AnimatedCounterProps {
  end: number;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({
  end,
  className,
  duration = 5,
}: AnimatedCounterProps) {
  return (
    <CountUp
      start={0}
      end={end}
      duration={duration}
      scrollSpyDelay={200}
      useEasing
      scrollSpyOnce
      enableScrollSpy
    >
      {({ countUpRef }) => <span ref={countUpRef} className={className} />}
    </CountUp>
  );
}
