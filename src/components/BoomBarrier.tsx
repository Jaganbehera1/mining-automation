import './BoomBarrier.css';

export type BarrierState = 'closed' | 'open';

interface BoomBarrierProps {
  entryBarrier: BarrierState;
  exitBarrier: BarrierState;
}

export function BoomBarrier({ entryBarrier, exitBarrier }: BoomBarrierProps) {
  return (
    <>
      <div className="boom-barrier entry-barrier">
        <div className="barrier-post">
          <div className="post-base"></div>
          <div className="post-body"></div>
          <div className={`barrier-arm ${entryBarrier}`}>
            <div className="arm-stripes">
              <div className="stripe"></div>
              <div className="stripe"></div>
              <div className="stripe"></div>
              <div className="stripe"></div>
            </div>
            <div className="arm-tip"></div>
          </div>
        </div>
      </div>

      <div className="boom-barrier exit-barrier">
        <div className="barrier-post">
          <div className="post-base"></div>
          <div className="post-body"></div>
          <div className={`barrier-arm ${exitBarrier}`}>
            <div className="arm-stripes">
              <div className="stripe"></div>
              <div className="stripe"></div>
              <div className="stripe"></div>
              <div className="stripe"></div>
            </div>
            <div className="arm-tip"></div>
          </div>
        </div>
      </div>
    </>
  );
}
