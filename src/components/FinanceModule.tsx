/**
 * CAFÉ OS — Módulo Inteligência Financeira
 * Financial KPIs, DRE tracking, plot cost allocation & profit metrics
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Filter,
  ArrowUpRight,
  X,
} from 'lucide-react';

export const FinanceModule: React.FC = () => {
  const { expenses, revenues, plots, addExpense, addRevenue } = useFarm();

  const [selectedPlotFilter, setSelectedPlotFilter] = useState<string>('TODOS');
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showAddRevenueModal, setShowAddRevenueModal] = useState(false);

  // New expense state
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState<number>(500);
  const [expCat, setExpCat] = useState<'Insumos' | 'Mão de Obra' | 'Combustível' | 'Manutenção' | 'Energia/Água' | 'Outros'>('Insumos');
  const [expPlotId, setExpPlotId] = useState('');

  // New revenue state
  const [revDesc, setRevDesc] = useState('');
  const [revAmount, setRevAmount] = useState<number>(10000);
  const [revBags, setRevBags] = useState<number>(10);
  const [revPriceBag, setRevPriceBag] = useState<number>(1000);

  // Filter logic
  const filteredExpenses = expenses.filter((e) => {
    if (selectedPlotFilter === 'TODOS') return true;
    return e.plotId === selectedPlotFilter;
  });

  const filteredRevenues = revenues.filter((r) => {
    if (selectedPlotFilter === 'TODOS') return true;
    return r.plotId === selectedPlotFilter;
  });

  const totalExpense = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalRevenue = filteredRevenues.reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalRevenue - totalExpense;
  const marginPct = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : '0';

  // Coffee Bag Cost calculation
  const totalBags = 1850;
  const costPerBag = totalBags > 0 ? Math.round(totalExpense / totalBags) : 0;
  const costPerHa = Math.round(totalExpense / 48.5);

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expDesc || expAmount <= 0) return;

    addExpense({
      date: new Date().toISOString().split('T')[0],
      category: expCat,
      description: expDesc,
      amount: expAmount,
      plotId: expPlotId || undefined,
    });

    setExpDesc('');
    setShowAddExpenseModal(false);
  };

  const handleCreateRevenue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revDesc || revAmount <= 0) return;

    addRevenue({
      date: new Date().toISOString().split('T')[0],
      description: revDesc,
      amount: revAmount,
      bagsSold: revBags,
      pricePerBag: revPriceBag,
    });

    setRevDesc('');
    setShowAddRevenueModal(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="finance-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              DRE da Fazenda & Custos Operacionais
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100">Inteligência Financeira</h1>
          <p className="text-base text-stone-400 mt-0.5">
            Controle de custos por talhão, custo por saca (R$/sc) e margem de rentabilidade.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowAddExpenseModal(true)}
            className="px-4 py-2.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-800 text-red-200 font-bold text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Despesa</span>
          </button>

          <button
            onClick={() => setShowAddRevenueModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-200 font-bold text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Receita</span>
          </button>
        </div>
      </div>

      {/* Filter by Plot */}
      <div className="flex items-center gap-2.5 bg-stone-900 p-3.5 rounded-2xl border border-stone-800 text-sm flex-wrap">
        <Filter className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="text-stone-300 font-bold">Filtrar por Talhão:</span>
        <select
          value={selectedPlotFilter}
          onChange={(e) => setSelectedPlotFilter(e.target.value)}
          className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-1.5 text-stone-200 focus:outline-none focus:border-amber-500 font-medium"
        >
          <option value="TODOS">Toda a Fazenda (48.5 ha)</option>
          {plots.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.areaHa} ha)
            </option>
          ))}
        </select>
      </div>

      {/* Key Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg card-hover-fx">
          <span className="text-sm font-bold uppercase tracking-wider text-stone-400">Faturamento Total</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 my-1.5">
            R$ {totalRevenue.toLocaleString('pt-BR')}
          </div>
          <span className="text-sm text-emerald-400 font-bold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Vendas de Café Registradas</span>
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg card-hover-fx">
          <span className="text-sm font-bold uppercase tracking-wider text-stone-400">Despesas Operacionais</span>
          <div className="text-2xl sm:text-3xl font-black text-red-400 my-1.5">
            R$ {totalExpense.toLocaleString('pt-BR')}
          </div>
          <span className="text-sm text-stone-400 font-medium">Insumos, mão de obra e energia</span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg card-hover-fx">
          <span className="text-sm font-bold uppercase tracking-wider text-stone-400">Custo por Saca (R$/sc)</span>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 my-1.5">
            R$ {costPerBag.toLocaleString('pt-BR')}
          </div>
          <span className="text-sm text-stone-400 font-medium">Custo/Ha: R$ {costPerHa.toLocaleString('pt-BR')}</span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg card-hover-fx">
          <span className="text-sm font-bold uppercase tracking-wider text-stone-400">Margem Líquida</span>
          <div className="text-2xl sm:text-3xl font-black text-stone-100 my-1.5">{marginPct}%</div>
          <span className="text-sm text-emerald-400 font-bold">Ponto de Equilíbrio: R$ 680/sc</span>
        </div>
      </div>

      {/* Expenses vs Revenues Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Expenses List */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-red-400" />
              <h2 className="font-bold text-stone-100 text-base">Últimas Despesas ({filteredExpenses.length})</h2>
            </div>
            <span className="text-sm font-black text-red-400">R$ {totalExpense.toLocaleString('pt-BR')}</span>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto custom-scrollbar pr-1">
            {filteredExpenses.map((exp) => (
              <div key={exp.id} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between text-sm">
                <div>
                  <div className="font-bold text-stone-200 text-base">{exp.description}</div>
                  <div className="text-sm text-stone-400 flex items-center gap-2 mt-0.5">
                    <span className="px-2 py-0.5 rounded-md bg-stone-800 text-amber-400 font-mono text-sm font-bold">{exp.category}</span>
                    <span>• {exp.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-red-400 text-base">- R$ {exp.amount.toLocaleString('pt-BR')}</div>
                  {exp.supplier && <div className="text-sm text-stone-400">{exp.supplier}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenues List */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h2 className="font-bold text-stone-100 text-base">Últimas Receitas ({filteredRevenues.length})</h2>
            </div>
            <span className="text-sm font-black text-emerald-400">R$ {totalRevenue.toLocaleString('pt-BR')}</span>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto custom-scrollbar pr-1">
            {filteredRevenues.map((rev) => (
              <div key={rev.id} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between text-sm">
                <div>
                  <div className="font-bold text-stone-200 text-base">{rev.description}</div>
                  <div className="text-sm text-stone-400 flex items-center gap-2 mt-0.5">
                    {rev.bagsSold && <span className="text-emerald-400 font-bold">{rev.bagsSold} Sacas</span>}
                    <span>• {rev.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-emerald-400 text-base">+ R$ {rev.amount.toLocaleString('pt-BR')}</div>
                  {rev.buyer && <div className="text-sm text-stone-400">{rev.buyer}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADD EXPENSE MODAL */}
      {showAddExpenseModal && (
        <div className="fixed inset-0 z-[100] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-stone-100 relative my-auto max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button
              onClick={() => setShowAddExpenseModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-stone-100 mb-1">Registrar Nova Despesa</h2>
            <p className="text-sm text-stone-400 mb-4">Lançamento financeiro com alocação por centro de custo.</p>

            <form onSubmit={handleCreateExpense} className="space-y-3.5 text-sm">
              <div>
                <label className="block font-bold text-stone-300 mb-1">Descrição</label>
                <input
                  type="text"
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  placeholder="Ex: Compra de 5 galões de Fungicida"
                  required
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-300 mb-1">Valor (R$)</label>
                  <input
                    type="number"
                    value={expAmount}
                    onChange={(e) => setExpAmount(Number(e.target.value))}
                    required
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-300 mb-1">Categoria</label>
                  <select
                    value={expCat}
                    onChange={(e: any) => setExpCat(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100 font-medium"
                  >
                    <option value="Insumos">Insumos</option>
                    <option value="Mão de Obra">Mão de Obra</option>
                    <option value="Combustível">Combustível</option>
                    <option value="Manutenção">Manutenção</option>
                    <option value="Energia/Água">Energia/Água</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-300 mb-1">Talhão de Destino (Opcional)</label>
                <select
                  value={expPlotId}
                  onChange={(e) => setExpPlotId(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100 font-medium"
                >
                  <option value="">Geral da Fazenda</option>
                  {plots.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-red-600 hover:bg-red-500 text-stone-100 font-bold py-3 rounded-xl text-sm transition-colors cursor-pointer"
              >
                Salvar Despesa
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD REVENUE MODAL */}
      {showAddRevenueModal && (
        <div className="fixed inset-0 z-[100] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-stone-100 relative my-auto max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button
              onClick={() => setShowAddRevenueModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-stone-100 mb-1">Registrar Nova Receita / Venda</h2>
            <p className="text-sm text-stone-400 mb-4">Lançamento de venda de lote de café.</p>

            <form onSubmit={handleCreateRevenue} className="space-y-3.5 text-sm">
              <div>
                <label className="block font-bold text-stone-300 mb-1">Descrição</label>
                <input
                  type="text"
                  value={revDesc}
                  onChange={(e) => setRevDesc(e.target.value)}
                  placeholder="Ex: Venda de Lote Catuaí 84 SCA"
                  required
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-300 mb-1">Valor Total (R$)</label>
                  <input
                    type="number"
                    value={revAmount}
                    onChange={(e) => setRevAmount(Number(e.target.value))}
                    required
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-300 mb-1">Sacas Vendidas</label>
                  <input
                    type="number"
                    value={revBags}
                    onChange={(e) => setRevBags(Number(e.target.value))}
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold py-3 rounded-xl text-sm transition-colors cursor-pointer shadow-md"
              >
                Salvar Receita
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

