import { useMemo, useState } from 'react';
import {
  ArrowRight,
  FlaskConical,
  Package,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { DIAGNOSTIC_TESTS, HEALTH_PACKAGES, TEST_CATEGORIES } from '../data/mockData';
import type { DiagnosticTest, HealthPackage, TestCategory } from '../types';

interface TestSearchProps {
  onViewTest: (test: DiagnosticTest) => void;
  onBookTest: (test: DiagnosticTest) => void;
  onViewPackage: (pkg: HealthPackage) => void;
  onBookPackage: (pkg: HealthPackage) => void;
}

export function TestSearch({
  onViewTest,
  onBookTest,
  onViewPackage,
  onBookPackage,
}: TestSearchProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TestCategory>('All');

  const { matchedTests, matchedPackages } = useMemo(() => {
    const q = query.trim().toLowerCase();

    const tests = DIAGNOSTIC_TESTS.filter((test) => {
      const inCategory =
        selectedCategory === 'All' ||
        test.category === selectedCategory ||
        test.secondaryCategories?.includes(selectedCategory);

      if (!inCategory) return false;
      if (!q) return true;

      return (
        test.name.toLowerCase().includes(q) ||
        test.category.toLowerCase().includes(q) ||
        test.description.toLowerCase().includes(q) ||
        test.parameters.some((p) => p.toLowerCase().includes(q))
      );
    });

    const packages = HEALTH_PACKAGES.filter((pkg) => {
      const inCategory =
        selectedCategory === 'All' ||
        selectedCategory === 'Full Body Checkup' ||
        pkg.category === selectedCategory ||
        (selectedCategory === 'Thyroid' &&
          pkg.includedProfiles.some((p) => p.toLowerCase().includes('thyroid'))) ||
        (selectedCategory === 'Vitamin Tests' &&
          pkg.includedProfiles.some((p) => p.toLowerCase().includes('vitamin'))) ||
        (selectedCategory === 'Heart Health' &&
          pkg.includedProfiles.some((p) => p.toLowerCase().includes('lipid'))) ||
        (selectedCategory === 'Liver Function' &&
          pkg.includedProfiles.some((p) => p.toLowerCase().includes('liver'))) ||
        (selectedCategory === 'Kidney Function' &&
          pkg.includedProfiles.some((p) => p.toLowerCase().includes('kidney')));

      if (!inCategory) return false;
      if (!q) return true;

      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.tagline.toLowerCase().includes(q) ||
        pkg.includedProfiles.some((p) => p.toLowerCase().includes(q))
      );
    });

    return { matchedTests: tests, matchedPackages: packages };
  }, [query, selectedCategory]);

  const showResults = query.trim().length > 0 || selectedCategory !== 'All';
  const totalResults = matchedTests.length + matchedPackages.length;

  return (
    <section id="search" className="relative z-10 -mt-2 pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-white p-5 sm:p-8 shadow-[0_20px_50px_-20px_rgba(11,37,69,0.14)] ring-1 ring-slate-200/90">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-navy-900">
                Find a Diagnostic Test or Profile
              </h2>
              <p className="text-[14px] text-slate-500 mt-0.5">
                Filter across routine blood tests, vitamin panels, and preventive packages.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full bg-teal-50 px-3 py-1 text-[12px] font-semibold text-teal-700">
              <Sparkles className="h-3.5 w-3.5" />
              Illustrative demo catalogue
            </span>
          </div>

          {/* Search input */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            />
            <input
              id="test-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tests, health packages or profiles..."
              aria-label="Search tests, health packages or profiles"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-12 text-[15px] text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Diagnostic test categories"
            className="mt-4 flex flex-wrap gap-2"
          >
            {TEST_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Quick suggestions when idle */}
          {!showResults && (
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
              <span className="font-medium text-slate-500">Popular searches:</span>
              {['CBC', 'Thyroid', 'HbA1c', 'Vitamin D', 'Lipid Profile'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="text-teal-700 hover:text-navy-900 font-medium underline decoration-teal-200 underline-offset-4 hover:decoration-navy-900 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          {/* Filtered sample search results */}
          {showResults && (
            <div className="mt-6 pt-5 border-t border-slate-200/80">
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-[13.5px] font-medium text-slate-600">
                  Showing <span className="font-bold text-navy-900">{totalResults}</span>{' '}
                  {totalResults === 1 ? 'result' : 'results'}
                  {selectedCategory !== 'All' && (
                    <>
                      {' '}
                      in <span className="font-semibold text-teal-700">{selectedCategory}</span>
                    </>
                  )}
                  {query.trim() && (
                    <>
                      {' '}
                      for &ldquo;<span className="font-semibold text-navy-900">{query.trim()}</span>&rdquo;
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                  className="text-[13px] font-semibold text-teal-700 hover:text-navy-900 transition-colors"
                >
                  Reset filters
                </button>
              </div>

              {totalResults === 0 ? (
                <div className="rounded-2xl bg-slate-50 p-8 text-center">
                  <p className="text-[15px] font-semibold text-navy-900">
                    No matching tests or packages found
                  </p>
                  <p className="text-[13.5px] text-slate-500 mt-1">
                    Try searching for &ldquo;CBC&rdquo;, &ldquo;Thyroid&rdquo;, &ldquo;Diabetes&rdquo;, or &ldquo;Vitamin&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[420px] overflow-y-auto pr-1">
                  {matchedTests.map((test) => (
                    <div
                      key={test.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 hover:border-teal-300 hover:shadow-md transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-semibold text-navy-800">
                            <FlaskConical className="h-3 w-3 text-teal-600" />
                            Test
                          </span>
                          <span className="text-[15px] font-bold text-navy-900">
                            ₹{test.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[15px] font-bold text-navy-900">
                          {test.name}
                        </h3>
                        <p className="mt-1 text-[12.5px] text-slate-500 line-clamp-2">
                          {test.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewTest(test)}
                          className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-[12.5px] font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookTest(test)}
                          className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-teal-700 transition-colors"
                        >
                          Book <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {matchedPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/35 p-4 hover:border-teal-400 hover:shadow-md transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                            <Package className="h-3 w-3" />
                            Package · {pkg.testCount} tests
                          </span>
                          <span className="text-[15px] font-bold text-navy-900">
                            ₹{pkg.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[15px] font-bold text-navy-900">
                          {pkg.name}
                        </h3>
                        <p className="mt-1 text-[12.5px] text-slate-600 line-clamp-2">
                          {pkg.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewPackage(pkg)}
                          className="flex-1 rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-navy-900 hover:bg-teal-50 transition-colors"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-navy-800 transition-colors"
                        >
                          Select <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
