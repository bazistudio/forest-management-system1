import React, { useState, useEffect, Fragment } from 'react';
import { FaCalculator, FaTree, FaCheckCircle, FaHashtag, FaSearch } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Transition } from '@headlessui/react';
<<<<<<< HEAD
import { TREE_FORMULAS } from '../../constants/formulas';
=======
>>>>>>> 7970ef44f2eb74e676ae0acf6241d77bb5b3e96c

const treeTypes = ["Type A (Commercial)", "Type B (Protected)", "Type C (Social)"];
const locationTypes = ["Canal Side", "Road Side", "Forest Range"];

const speciesList = [
  { name: "Shisham", shortcut: "sh" },
  { name: "Semal", shortcut: "Se" },
  { name: "Eucalyptus", shortcut: "Eu" },
  { name: "Toot", shortcut: "t" },
  { name: "Others", shortcut: "Ot" },
  { name: "Teak", shortcut: "tk" },
  { name: "Kikar", shortcut: "ki" },
  { name: "Pine", shortcut: "pi" },
  { name: "Babul", shortcut: "ba" },
];

const VolumeCalculator = () => {
  const [entries, setEntries] = useState([]);
  const [query, setQuery] = useState('');
  const [formData, setFormData] = useState({
    sNo: '',
    type: treeTypes[0],
    locationType: locationTypes[0],
    rdKm: '',
    specie: speciesList[0].name,
    girth: 0,
    age: 0
  });

  const filteredSpecies = query === ''
    ? speciesList
    : speciesList.filter((s) => {
        return s.name.toLowerCase().includes(query.toLowerCase()) || 
               s.shortcut.toLowerCase() === query.toLowerCase();
      });

  // Handle shortcut auto-selection
  useEffect(() => {
    const shortcutMatch = speciesList.find(s => s.shortcut.toLowerCase() === query.toLowerCase());
    if (shortcutMatch) {
      setFormData(prev => ({ ...prev, specie: shortcutMatch.name }));
    }
  }, [query]);

  const calculateResults = (girth, age) => {
<<<<<<< HEAD
    return TREE_FORMULAS.calculateVolume(girth, age);
=======
    const total = parseFloat((Math.pow(girth / 4, 2) * (age * 0.15)).toFixed(3));
    const timber = parseFloat((total * 0.75).toFixed(3));
    const fuelwood = parseFloat((total - timber).toFixed(3));
    return { timber, fuelwood, total };
>>>>>>> 7970ef44f2eb74e676ae0acf6241d77bb5b3e96c
  };

  const getRandomStatus = () => {
    const r = Math.random();
    if (r > 0.9) return 'Damaged';
    if (r > 0.8) return 'Observation';
    return 'Healthy';
  };

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!formData.sNo || formData.girth <= 0 || formData.age <= 0) return;

    const { timber, fuelwood, total } = calculateResults(formData.girth, formData.age);
    
    const newEntry = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      timber,
      fuelwood,
      total,
      status: getRandomStatus(),
    };

    setEntries([newEntry, ...entries]);
    setFormData({ 
      ...formData, 
      sNo: (parseInt(formData.sNo) + 1).toString() || '', 
      girth: 0, 
      age: 0 
    });
    setQuery('');
  };

  return (
    <div className="space-y-6">
      {/* FORM SECTION */}
      <div className="card p-6 bg-white border-l-4 border-l-primary shadow-sm">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <FaCalculator />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 m-0">Tree Volume Calculator</h2>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">Shortcut Ready: sh=Shisham, Se=Semal, Eu=Eucalyptus, t=Toot, Ot=Others</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">GOVT. INTERNAL SYSTEM</span>
          </div>
        </div>

        <form onSubmit={handleAddEntry} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="space-y-1.5">
              <label className="text-pro-label">S.No</label>
              <div className="relative">
                <FaHashtag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]" />
                <input 
                  type="text" 
                  value={formData.sNo}
                  onChange={(e) => setFormData({...formData, sNo: e.target.value})}
                  className="input-field py-1.5 pl-7 text-sm"
                  placeholder="001"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="input-field py-1.5 text-sm"
              >
                {treeTypes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">Canal/Road</label>
              <select 
                value={formData.locationType}
                onChange={(e) => setFormData({...formData, locationType: e.target.value})}
                className="input-field py-1.5 text-sm"
              >
                {locationTypes.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">RD/km</label>
              <input 
                type="text" 
                value={formData.rdKm}
                onChange={(e) => setFormData({...formData, rdKm: e.target.value})}
                className="input-field py-1.5 text-sm"
                placeholder="12/4"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">Specie</label>
              <div className="relative">
                <Combobox 
                  value={formData.specie} 
                  onChange={(val) => setFormData({...formData, specie: val || ''})}
                >
                  <div className="relative">
                    <ComboboxInput
                      className="input-field py-1.5 text-sm pl-8"
                      displayValue={(val) => val}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Type sh, Se, Eu..."
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">
                      <FaSearch />
                    </div>
                  </div>
                  <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                    afterLeave={() => setQuery('')}
                  >
                    <ComboboxOptions className="absolute mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-sm shadow-lg ring-1 ring-black/5 focus:outline-none z-50 border border-slate-100">
                      {filteredSpecies.length === 0 && query !== '' ? (
                        <div className="relative cursor-default select-none px-4 py-2 text-slate-700">
                          Nothing found.
                        </div>
                      ) : (
                        filteredSpecies.map((s) => (
                          <ComboboxOption
                            key={s.name}
                            className={({ active }) =>
                              `relative cursor-default select-none py-2 pl-10 pr-4 ${
                                active ? 'bg-primary text-white' : 'text-slate-900'
                              }`
                            }
                            value={s.name}
                          >
                            {({ selected, active }) => (
                              <>
                                <span className={`block truncate ${selected ? 'font-bold' : 'font-normal'}`}>
                                  {s.name} <span className={`ml-2 text-[10px] uppercase font-black ${active ? 'text-white/70' : 'text-slate-400'}`}>[{s.shortcut}]</span>
                                </span>
                                {selected ? (
                                  <span className={`absolute inset-y-0 left-0 flex items-center pl-3 ${active ? 'text-white' : 'text-primary'}`}>
                                    <FaCheckCircle className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                ) : null}
                              </>
                            )}
                          </ComboboxOption>
                        ))
                      )}
                    </ComboboxOptions>
                  </Transition>
                </Combobox>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">Girth (m)</label>
              <input 
                type="number" 
                step="0.01"
                value={formData.girth || ''}
                onChange={(e) => setFormData({...formData, girth: parseFloat(e.target.value)})}
                className="input-field py-1.5 text-sm"
                placeholder="0.00"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-pro-label">Age (Years)</label>
              <input 
                type="number" 
                value={formData.age || ''}
                onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
                className="input-field py-1.5 text-sm"
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 py-2.5">
              <FaTree />
              Process & Record Entry
            </button>
          </div>
        </form>
      </div>

      {/* RESULTS TABLE */}
      <div className="card overflow-x-auto shadow-md border-slate-200">
        <table className="w-full text-left border-collapse min-w-[1200px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">S.No</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Type</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Canal/Road</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">RD/km</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Specie</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Girth</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Age</th>
              
              <th className="px-4 py-3 text-[10px] font-bold text-primary uppercase tracking-widest text-right bg-primary/5">Timber (m³)</th>
              <th className="px-4 py-3 text-[10px] font-bold text-primary uppercase tracking-widest text-right bg-primary/5">F/wood (m³)</th>
              <th className="px-4 py-3 text-[10px] font-bold text-primary uppercase tracking-widest text-right bg-primary/10">Total (m³)</th>
              
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-6 py-16 text-center text-slate-400 italic bg-white">
                    <div className="flex flex-col items-center gap-3">
                      <FaCalculator className="text-3xl text-slate-200" />
                      <p>No records found. Please enter tree data to calculate volumes.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                  <motion.tr 
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors bg-white group"
                  >
                    <td className="px-4 py-3 text-center font-bold text-slate-400 text-xs">#{entry.sNo}</td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-semibold text-slate-700">{entry.type}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 font-medium">{entry.locationType}</td>
                    <td className="px-4 py-3 text-center text-xs font-mono text-slate-500">{entry.rdKm}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                        <span className="text-sm font-bold text-slate-800">{entry.specie}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-xs text-slate-600">{entry.girth}m</td>
                    <td className="px-4 py-3 text-center text-xs text-slate-600 font-bold">{entry.age} <span className="text-[10px] font-normal text-slate-400">Yrs</span></td>
                    
                    <td className="px-4 py-3 text-right bg-primary/5 font-mono text-sm text-slate-700">{entry.timber}</td>
                    <td className="px-4 py-3 text-right bg-primary/5 font-mono text-sm text-slate-700">{entry.fuelwood}</td>
                    <td className="px-4 py-3 text-right bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <span className="text-base font-black text-primary">{entry.total}</span>
                    </td>
                    
                    <td className="px-4 py-3 text-center">
                      <StatusBadge status={entry.status} />
                    </td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  switch (status) {
    case 'Healthy':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 rounded text-[10px] font-black border border-green-200">
          HEALTHY
        </span>
      );
    case 'Damaged':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-700 rounded text-[10px] font-black border border-red-200">
          DAMAGED
        </span>
      );
    case 'Observation':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] font-black border border-amber-200">
          OBSERVE
        </span>
      );
    default:
      return <span className="text-[10px] font-black text-slate-500">{status}</span>;
  }
};

export default VolumeCalculator;
