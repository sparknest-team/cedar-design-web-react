// @vitest-environment node
import {createHash} from 'node:crypto'
import {describe,expect,test} from 'vitest'
import {getGroupColumns} from '../render/columns'
import {getFixedNumber,getOperationFixedNumber,getOperationStyle} from '../render/cell-layout'
import {updateColumnsWidth} from '../hooks/use-columns-layout'
import {markTableExtraColumn,getColumnLayoutKey} from '../extra-column'
import type {TableColumnData, TableOperationColumn} from '../types'

// These digests are captured from the original implementation BEFORE extraction.
// They cover output widths and per-column writebacks, not a second copy of the algorithm.
const digest = (value: unknown) => createHash('sha256').update(JSON.stringify(value, (_key, item) =>
  typeof item === 'number' && !Number.isFinite(item) ? String(item) : item,
)).digest('hex')

describe('pre-refactor Table layout compatibility', () => {
  test('width allocation preserves rounding, missing fields, collisions and writebacks', () => {
    let seed = 241119
    const pick = <T,>(items: T[]): T => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return items[seed % items.length]
    }
    const results: unknown[] = []
    for (let index = 0; index < 800; index++) {
      const source: TableColumnData[] = Array.from({ length: pick([0, 1, 2, 3, 5]) }, (_, column) => ({
        dataIndex: pick([`c${column}`, `c${column}`, 'duplicate', '', undefined]),
        width: pick([undefined, undefined, 0, 40, 81, 160, 1.5]),
        minWidth: pick([undefined, 0, 50, 83]),
        _resizeWidth: pick([undefined, undefined, 0, 110, NaN]),
        _realWidth: 999,
      }))
      if (index % 3 === 0) source.push(markTableExtraColumn({ dataIndex: pick(['duplicate', 'extra']), width: 28, _realWidth: 999 }))
      const { dataColumns } = getGroupColumns(source, new Map(), {})
      const result = updateColumnsWidth({
        containerWidth: pick([0, 100, 300, 601, 1000]),
        dataColumns,
        operations: pick([[], [{ name: 'selection-checkbox' as const }], [{ name: 'expand' as const, width: 0 }, { name: 'selection-checkbox' as const, width: 43 }]]),
        fit: pick([true, false]),
        exactDataIndexes: pick([undefined, ['duplicate'], ['extra']]),
      })
      results.push({ result, columns: dataColumns.map(column => ({ key: getColumnLayoutKey(column), realWidth: column._realWidth })) })
    }
    expect(digest(results)).toBe("0afbad8560c78277571ac3973617a1f53a738bb940051437cb68e50edd92022b")
  })

  test('frozen offsets preserve group boundaries, physical sides and operation identity', () => {
    const results: unknown[] = []
    for (const dir of ['ltr', 'rtl'] as const) {
      for (const layout of [undefined, 'fixed', 'auto'] as const) {
        for (const resize of [undefined, 0, 131]) {
          const columns: TableColumnData[] = [
            { title: 'Left', children: [{ dataIndex: 'a', fixed: 'left', width: 80, _realWidth: 91, _resizeWidth: resize }, { dataIndex: 'b', fixed: 'left', width: 90 }] },
            { title: 'Mixed', children: [{ dataIndex: 'c', width: 120 }, { dataIndex: 'd', fixed: 'right', width: 140, _realWidth: 151, _resizeWidth: resize }] },
            { dataIndex: 'e', fixed: 'right', width: 70 },
            markTableExtraColumn({ dataIndex: 'a', fixed: 'right', width: 28 }),
          ]
          const { dataColumns, groupColumns } = getGroupColumns(columns, new Map(), {}, dir)
          for (const operations of [
            [] as TableOperationColumn[],
            [{ name: 'expand', fixed: true, width: 40, _realWidth: 53 }, { name: 'selection-checkbox', fixed: true, width: 0 }, { name: 'expand', fixed: false, width: 31 }] as TableOperationColumn[],
          ]) {
            results.push({ dir, layout, resize,
              columns: [...dataColumns, ...groupColumns.flat()].map(column => ({ key: getColumnLayoutKey(column), fixed: column.fixed, offset: getFixedNumber(column, { dataColumns, operations }, layout, dir) })),
              operations: [...operations, { name: 'expand', fixed: true } as TableOperationColumn].map(column => ({ offset: getOperationFixedNumber(column, operations), style: getOperationStyle(column, operations, dir, dataColumns, layout) })),
            })
          }
        }
      }
    }
    expect(digest(results)).toBe("d13c835676ebce051c595e8c088d6afad2aeb310f78ed29f1f0533812660fa85")
  })

})
