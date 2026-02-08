import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { BuildingCase } from '../types';

interface SankeyFlowChartProps {
  data: BuildingCase[];
}

const SankeyFlowChart: React.FC<SankeyFlowChartProps> = ({ data }) => {
  const buildings = data;

  const option = useMemo(() => {
    // 1. Determine top structure tags (top 5)
    const tagCounts: Record<string, number> = {};
    buildings.forEach(b => {
      b.structure_tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    
    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6) // Taking top 6 for a better visual spread
      .map(entry => entry[0]);

    // 2. Build Nodes and Links
    const nodesSet = new Set<string>();
    const linksMap: Record<string, number> = {};

    buildings.forEach(b => {
      const type = b.type;
      const material = b.material_tags[0] || '未知材质';
      
      // Node Layer 1 & 2
      nodesSet.add(type);
      nodesSet.add(material);

      // Link Layer 1 -> Layer 2 (Type -> Material)
      const key1 = `${type}::${material}`;
      linksMap[key1] = (linksMap[key1] || 0) + 1;

      // Node Layer 3 & Link Layer 2 -> Layer 3 (Material -> Top Structure)
      b.structure_tags.forEach(tag => {
        if (topTags.includes(tag)) {
          nodesSet.add(tag);
          const key2 = `${material}::${tag}`;
          linksMap[key2] = (linksMap[key2] || 0) + 1;
        }
      });
    });

    const nodes = Array.from(nodesSet).map(name => ({ name }));
    const links = Object.entries(linksMap).map(([key, value]) => {
      const [source, target] = key.split('::');
      return { source, target, value };
    });

    return {
      title: {
        text: '建筑逻辑流向分析 Type-Material-Structure Flow',
        left: 'center',
        top: 20,
        textStyle: { color: '#111827', fontWeight: 'bold', fontSize: 20, fontFamily: 'serif' }
      },
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
        formatter: (params: any) => {
          if (params.dataType === 'edge') {
            return `${params.data.source} → ${params.data.target}: ${params.data.value} 案例`;
          }
          return `${params.name}: ${params.value} 关联数`;
        }
      },
      series: [
        {
          type: 'sankey',
          layout: 'none',
          emphasis: { focus: 'adjacency' },
          data: nodes,
          links: links,
          top: '15%',
          bottom: '10%',
          left: '5%',
          right: '5%',
          nodeWidth: 20,
          nodeGap: 15,
          label: {
            position: 'right',
            color: '#374151',
            fontWeight: 'bold',
            fontSize: 12
          },
          lineStyle: {
            color: 'gradient',
            curveness: 0.5,
            opacity: 0.3
          },
          itemStyle: {
            borderWidth: 1,
            borderColor: '#aaa'
          }
        }
      ],
      color: ['#9A3412', '#B45309', '#475569', '#6B8E23', '#A0522D', '#CD853F', '#708090', '#D2B48C']
    };
  }, [buildings]);

  return (
    <div className="w-full h-full bg-white rounded-3xl p-6 shadow-premium overflow-hidden">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};

export default SankeyFlowChart;
