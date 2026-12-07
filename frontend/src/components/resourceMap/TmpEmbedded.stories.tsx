import { useLocation } from 'react-router-dom';
import { TestContext } from '../../test';
import { GraphSource } from './graph/graphModel';
import { GraphView } from './GraphView';

export default { title: 'TmpEmbedded' };

const source: GraphSource = {
  id: 's',
  label: 'Demo',
  useData() {
    return {
      nodes: [
        { id: 'a', label: 'Service web', subtitle: 'default' },
        { id: 'b', label: 'Pod web-1', subtitle: 'default' },
      ],
      edges: [{ id: 'e', source: 'a', target: 'b' }],
    };
  },
};

function Host({ embedded }: { embedded: boolean }) {
  const loc = useLocation();
  return (
    <div style={{ padding: 12, fontFamily: 'sans-serif' }}>
      <h2>Host page (plugin detail), embedded={String(embedded)}</h2>
      <div style={{ fontFamily: 'monospace', background: '#eef', padding: 8, marginBottom: 8 }}>
        Host page URL: {loc.pathname}
        {loc.search}
      </div>
      <GraphView
        height="420px"
        embedded={embedded}
        defaultSources={[source]}
        defaultRelations={[]}
        defaultNodeSelection="a"
      />
    </div>
  );
}

const ctx = (embedded: boolean) => (
  <TestContext urlPrefix="/c/test/plugin" urlSearchParams={{ tab: 'graph', namespace: 'default' }}>
    <Host embedded={embedded} />
  </TestContext>
);
export const Before = () => ctx(false);
export const After = () => ctx(true);
