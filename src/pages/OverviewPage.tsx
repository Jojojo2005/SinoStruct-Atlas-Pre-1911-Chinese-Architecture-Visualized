import React, { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import casesData from '../data/cases.json';
import { BuildingCase } from '../types';
import GeoDistributionMap from '../components/GeoDistributionMap';
import SankeyFlowChart from '../components/SankeyFlowChart';
import { Lightbulb, Info, ArrowRight, Eye, BookOpen, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

interface InterpretiveLayerProps {
  whatYouSee: string;
  culturalMeaning: string;
  example: { name: string; link: string };
}

const InterpretiveLayer: React.FC<InterpretiveLayerProps> = ({ whatYouSee, culturalMeaning, example }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 space-y-4 h-full flex flex-col justify-center">
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-arch-primary font-bold text-sm uppercase tracking-wider">
        <Eye size={16} /> What You See
      </div>
      <p className="text-gray-700 leading-relaxed text-sm">{whatYouSee}</p>
    </div>
    
    <div className="w-full h-px bg-gray-200/50" />
    
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-arch-accent font-bold text-sm uppercase tracking-wider">
        <BookOpen size={16} /> Cultural Meaning
      </div>
      <p className="text-gray-700 leading-relaxed text-sm">{culturalMeaning}</p>
    </div>

    <div className="w-full h-px bg-gray-200/50" />

    <div className="space-y-2">
      <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-wider">
        <Search size={16} /> Example
      </div>
      <Link to={example.link} className="inline-flex items-center gap-2 text-gray-900 font-bold hover:text-arch-primary transition-colors group">
        {example.name}
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-gray-400 group-hover:text-arch-primary" />
      </Link>
    </div>
  </div>
);

const OverviewPage: React.FC = () => {
  const allBuildings = casesData as BuildingCase[];
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  const filteredBuildings = useMemo(() => {
    if (!selectedProvince) return allBuildings;
    // Simple matching: checks if the region string contains the first 2 chars of the selected province
    // e.g. "山西五台" contains "山西" from "山西省"
    const keyword = selectedProvince.substring(0, 2);
    return allBuildings.filter(b => b.region.includes(keyword));
  }, [allBuildings, selectedProvince]);

  // Data for Timeline Chart
  const timelineOption = useMemo(() => {
    const data = filteredBuildings.map(b => ({
      name: b.name_zh,
      value: [b.year_start, 1, b.type],
      label: b.name_zh
    }));

    return {
      title: { text: '建筑年代分布 Timeline Distribution', left: 'center' },
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.data.name}<br/>年代: ${params.data.value[0]}<br/>类型: ${params.data.value[2]}`
      },
      grid: { bottom: '15%' },
      xAxis: { 
        type: 'value', 
        name: '年份 Year',
        min: 500,
        max: 1920,
        splitLine: { show: true }
      },
      yAxis: { show: false },
      series: [{
        type: 'scatter',
        symbolSize: 20,
        data: data,
        itemStyle: {
          color: (params: any) => {
            const colors: any = { 
              '民居': '#CD853F', 
              '桥梁': '#8B4513', 
              '官府': '#D2B48C', 
              '皇宫': '#A0522D',
              '宗教': '#6B8E23',
              '防御': '#708090'
            };
            return colors[params.data.value[2]] || '#ccc';
          }
        },
        label: {
          show: false,
          position: 'top',
          formatter: '{b}',
          fontSize: 10
        },
        emphasis: {
          label: {
            show: true
          }
        }
      }]
    };
  }, [filteredBuildings]);

  // Data for Matrix Chart (Structure Tag x Building Type)
  const matrixOption = useMemo(() => {
    const types = ['民居', '桥梁', '官府', '皇宫', '宗教', '防御'];
    const tags = Array.from(new Set(filteredBuildings.flatMap(b => b.structure_tags))).slice(0, 10);
    
    const matrixData: any[] = [];
    types.forEach((type, tIdx) => {
      tags.forEach((tag, tagIdx) => {
        const count = filteredBuildings.filter(b => b.type === type && b.structure_tags.includes(tag)).length;
        matrixData.push([tIdx, tagIdx, count]);
      });
    });

    return {
      title: { text: '结构要素关系矩阵 Structural Elements Matrix', left: 'center' },
      tooltip: { position: 'top' },
      grid: { height: '70%', top: '15%' },
      xAxis: { type: 'category', data: types, splitArea: { show: true } },
      yAxis: { type: 'category', data: tags, splitArea: { show: true } },
      visualMap: {
        min: 0,
        max: 5,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '0%',
        inRange: { color: ['#fff', '#D2B48C', '#8B4513'] }
      },
      series: [{
        name: '出现频率 Frequency',
        type: 'heatmap',
        data: matrixData,
        label: { show: true },
        emphasis: {
          itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' }
        }
      }]
    };
  }, [filteredBuildings]);

  const handleRegionClick = (regionName: string) => {
    if (selectedProvince === regionName) {
      setSelectedProvince(null);
    } else {
      setSelectedProvince(regionName);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
           <div className="p-3 bg-arch-primary text-white rounded-xl shadow-lg shadow-arch-primary/20">
             <Lightbulb size={28} />
           </div>
           <div>
             <h1 className="text-3xl font-black text-gray-900 font-serif">Cultural Pattern Discovery Tool</h1>
             <p className="text-arch-primary font-bold text-lg">文化规律发现工具</p>
           </div>
        </div>
        <p className="text-gray-500 max-w-2xl text-lg">
          Don't just look at data—understand the "Why" behind Chinese architecture. 
          Use this tool to explore macro patterns and their cultural significance.
        </p>
        
        <div className={`p-4 rounded-xl border transition-all ${selectedProvince ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-100'}`}>
           <div className="flex items-center justify-between">
              <div>
                 <span className="font-bold text-gray-700">当前视图 Current View: </span>
                 <span className="ml-2 text-lg text-arch-primary font-bold">
                    {selectedProvince ? `${selectedProvince} (${filteredBuildings.length} 案例 Cases)` : `全国视图 All Regions (${allBuildings.length} 案例 Cases)`}
                 </span>
              </div>
              {selectedProvince && (
                 <button 
                   onClick={() => setSelectedProvince(null)}
                   className="px-4 py-2 bg-white text-gray-600 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 hover:text-arch-primary transition-colors text-sm font-bold"
                 >
                    重置视图 Reset Filter
                 </button>
              )}
           </div>
           {selectedProvince && (
              <p className="mt-2 text-sm text-gray-600">
                 已筛选显示该地区的建筑分布、年代跨度及结构流向。 Showing filtered data for {selectedProvince}.
              </p>
           )}
        </div>
      </header>

      <div className="space-y-16">
        {/* Timeline Chart Card */}
        <section className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
             <h3 className="text-xl font-bold text-gray-900">1. Timeline Distribution (时间分布)</h3>
             <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">TEMPORAL</span>
          </div>
          <div className="grid lg:grid-cols-3">
             <div className="lg:col-span-2 p-8 h-[400px]">
                <ReactECharts option={timelineOption} style={{ height: '100%' }} />
             </div>
             <div className="border-t lg:border-t-0 lg:border-l border-gray-100 p-6">
                <InterpretiveLayer 
                   whatYouSee="Most surviving wooden structures (orange/brown dots) are clustered in the Song, Liao, Jin, and Yuan dynasties (10th-14th century)."
                   culturalMeaning="This reflects the maturity of timber construction techniques (e.g., standardisation of Dougong) and strong state/religious patronage during these periods."
                   example={{ name: "Foguang Temple (Tang Dynasty)", link: "/detail/case-001" }}
                />
             </div>
          </div>
        </section>

        {/* Geo Distribution Map Card */}
        <section className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
             <h3 className="text-xl font-bold text-gray-900">2. Spatial Distribution (地理空间)</h3>
             <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">SPATIAL</span>
          </div>
          <div className="grid lg:grid-cols-3">
             <div className="lg:col-span-2 p-8 h-[600px]">
                <GeoDistributionMap 
                  data={allBuildings} 
                  selectedRegion={selectedProvince} 
                  onRegionClick={handleRegionClick} 
                />
             </div>
             <div className="border-t lg:border-t-0 lg:border-l border-gray-100 p-6">
                <InterpretiveLayer 
                   whatYouSee="A dense cluster in Shanxi (North) and a secondary cluster in the Jiangnan region (Southeast)."
                   culturalMeaning="Shanxi's dry climate turned it into a 'Museum on Ground' for early wood structures. The southern cluster reflects the economic shift to the Yangtze region in later dynasties."
                   example={{ name: "Foguang Temple (Shanxi)", link: "/detail/case-001" }}
                />
             </div>
          </div>
        </section>

        {/* Matrix Chart Card */}
        <section className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
             <h3 className="text-xl font-bold text-gray-900">3. Structural Correlation (结构关联)</h3>
             <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">STRUCTURAL</span>
          </div>
          <div className="grid lg:grid-cols-3">
             <div className="lg:col-span-2 p-8 h-[500px]">
                <ReactECharts option={matrixOption} style={{ height: '100%' }} />
             </div>
             <div className="border-t lg:border-t-0 lg:border-l border-gray-100 p-6">
                <InterpretiveLayer 
                   whatYouSee="Complex elements like 'Dougong' (Brackets) strongly correlate with Palace and Temple types, while absent in simple Civil Dwellings."
                   culturalMeaning="Architecture was a status symbol. The 'Code of Building Standards' (Yingzao Fashi) strictly regulated structural complexity based on social hierarchy."
                   example={{ name: "Foguang Temple (Dougong)", link: "/detail/case-001" }}
                />
             </div>
          </div>
        </section>

        {/* Sankey Flow Chart Card */}
        <section className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
             <h3 className="text-xl font-bold text-gray-900">4. Material & Logic Flow (逻辑流向)</h3>
             <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">LOGICAL</span>
          </div>
          <div className="grid lg:grid-cols-3">
             <div className="lg:col-span-2 p-8 h-[600px]">
                <SankeyFlowChart data={filteredBuildings} />
             </div>
             <div className="border-t lg:border-t-0 lg:border-l border-gray-100 p-6">
                <InterpretiveLayer 
                   whatYouSee="Strong flows: 'Wood' → 'Beam-Lift' → 'Palace/Temple'; 'Stone' → 'Arch' → 'Bridge'."
                   culturalMeaning="Material dictates structure. Wood was chosen for 'living' spaces (flexibility) despite decay, while Stone was reserved for 'eternal' infrastructure like bridges."
                   example={{ name: "Foguang Temple (Wood)", link: "/detail/case-001" }}
                />
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OverviewPage;
