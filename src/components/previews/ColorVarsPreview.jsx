import { useCustomTheme } from '../../hooks/useCustomContext'

const ColorVarsPreview = () => {
  const { draft: { colorVariables }, getVarVal } = useCustomTheme();
  return (
    <section className="rounded border border-borders py-4 px-6 grid gap-4"
      style={{
        color: getVarVal("--text"),
        backgroundColor: getVarVal("--background"),
      }}
    >
      
      <h1 className="text-2xl font-bold">Hello World!</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere sequi incidunt porro saepe nemo. Nostrum, quam id debitis voluptatibus recusandae error, nihil officia animi accusantium deleniti voluptatem reiciendis officiis et.</p>
      
      <section className="flex flex-wrap gap-2 p-2 border rounded"
        style={{color: getVarVal("--btn-text"), borderColor: getVarVal("--borders")}}
      >
        <button className="px-4 py-2 rounded-full cursor-pointer" 
          style={{backgroundColor: getVarVal("--btn-bg-dk")}}
        >Dark Button</button>

        <button className="px-4 py-2 rounded-full cursor-pointer" 
          style={{backgroundColor: getVarVal("--btn-bg-pr")}}
        >Primary Button</button>

        <button className="px-4 py-2 rounded-full cursor-pointer" 
          style={{backgroundColor: getVarVal("--btn-bg-acc")}}
        >Accent Button</button>

        <button className="px-4 py-2 border rounded-full cursor-pointer" 
          style={{borderColor: getVarVal("--delete"), color: getVarVal("--delete")}}
        >Delete Button</button>
      </section>

    </section>
  )
}

export default ColorVarsPreview