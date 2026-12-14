import { useRef } from "react";
import { IgrButton } from "@infragistics/igniteui-react";
import { IgrColumn, IgrGrid } from "@infragistics/igniteui-react-grids";

const sampleData = [
  { id: 1, name: "John", country: "USA", age: 37 },
  { id: 2, name: "Alice", country: "India", age: 32 },
  { id: 3, name: "Bob", country: "Korea", age: 25 },
  { id: 4, name: "Doe", country: "Japan", age: 20 },
];

// navigation プロパティの型定義を補完する。
type IgrGridWithNavigation = IgrGrid & {
  navigation: { setActiveNode(node: { row: number; column: number }): void };
};

export const App = () => {
  const gridRef = useRef<IgrGrid>(null);

  const onClickEditCell = () => {
    const grid = gridRef.current as IgrGridWithNavigation | null;
    if (!grid) return;
    const cell = grid.getCellByColumn(3, "name");

    // これが無いと、アクティブなセルが元の場所に残り、編集中のセルと食い違う。
    grid.navigation.setActiveNode({
      row: cell.row.index,
      column: cell.column.visibleIndex,
    });

    cell.editMode = true;
  };

  return (
    <div style={{ maxWidth: 600, padding: 24, margin: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <IgrButton onClick={onClickEditCell}>4 行目の Name セルを編集する</IgrButton>
      </div>
      <IgrGrid ref={gridRef} data={sampleData} primaryKey="id" width="100%" height="300px" style={{ "--ig-size": "var(--ig-size-small)" }}>
        <IgrColumn field="name" header="Name" editable />
        <IgrColumn field="country" header="Country" editable />
        <IgrColumn field="age" header="Age" dataType="number" editable />
      </IgrGrid>
    </div>
  );
};
