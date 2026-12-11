"use strict";

const traversalOrders = {
  inorder: {label:"Inorder", description:"Left subtree → node → right subtree. For a BST, this visits distinct keys in ascending order."},
  preorder: {label:"Preorder", description:"Node → left subtree → right subtree. Visit the parent before its children."},
  postorder: {label:"Postorder", description:"Left subtree → right subtree → node. Visit the children before their parent."}
};

function traversalCode(order) {
  if (!traversalOrders[order]) throw new Error(`Unknown traversal: ${order}`);
  const steps = {inorder:["left","visit","right"], preorder:["visit","left","right"], postorder:["left","right","visit"]}[order];
  return `void ${order}(Node node) {\n  if (node == null) return;\n${steps.map(step=>step==="visit"?"  visit(node);":`  ${order}(node.${step});`).join("\n")}\n}`;
}

const avlCode = `Node root = null;
for (int key : input)
  root = insert(root, key);

Node insert(Node node, int key) {
  if (node == null) return new Node(key);
  if (key < node.key) node.left = insert(node.left, key);
  else if (key > node.key) node.right = insert(node.right, key);
  else return node; // duplicate
  updateHeight(node);
  int balance = height(node.right) - height(node.left);
  if (balance < -1 && key > node.left.key)
    node.left = rotateLeft(node.left);
  if (balance < -1) return rotateRight(node);
  if (balance > 1 && key < node.right.key)
    node.right = rotateRight(node.right);
  if (balance > 1) return rotateLeft(node);
  return node;
}
// rotateLeft / rotateRight are helper operations: each relinks
// the subtree and updates the heights of the two rotated nodes.
// Empty subtree height = 0; a leaf has height 1.`;

function makeAvlTrace(input) {
  let root=null;const frames=[],stack=[];let active=[];
  const height=node=>node?node.height:0;
  const name=node=>node?String(node.value):"null";
  function snapshot(code,info,message=code) {
    const nodes=[];
    function collect(node,parent,side,path){
      if(!node)return;
      nodes.push({id:node.id,value:node.value,parent:parent?parent.id:null,side,path});
      collect(node.left,node,"left",path+"L");collect(node.right,node,"right",path+"R");
    }
    collect(root,null,"","");
    frames.push({message,traceCode:code,traceValues:`${info}${stack.length?`\nCall stack: ${stack.join(" → ")}`:""}`,active:[...active],done:[],kind:"tree",nodes,items:[],extra:"",heapSize:0});
  }
  function update(n){n.height=1+Math.max(height(n.left),height(n.right));}
  function rotateLeft(n){const pivot=n.right;n.right=pivot.left;pivot.left=n;update(n);update(pivot);return pivot;}
  function rotateRight(n){const pivot=n.left;n.left=pivot.right;pivot.right=n;update(n);update(pivot);return pivot;}
  function insert(node,item,replace) {
    stack.push(`insert(${name(node)}, ${item.value})`);active=node?[node.id]:[];
    snapshot("Node insert(Node node, int key) {",`node = ${name(node)}, key = ${item.value}`);
    snapshot("if (node == null) return new Node(key);",`node == null → ${node===null}`);
    if(!node){
      const created={id:item.id,value:item.value,left:null,right:null,height:1};replace(created);active=[created.id];
      snapshot("return new Node(key);",`Create node ${item.value} with height 1.`);stack.pop();return created;
    }
    snapshot("if (key < node.key) node.left = insert(node.left, key);",`${item.value} < ${node.value} → ${item.value<node.value}`);
    if(item.value<node.value) {
      snapshot("node.left = insert(node.left, key);",`Call insert(${name(node.left)}, ${item.value}).`);
      node.left=insert(node.left,item,child=>{node.left=child;});
      snapshot("node.left = insert(node.left, key); // assignment",`node.left = ${name(node.left)}.`);
    } else {
      snapshot("else if (key > node.key) node.right = insert(node.right, key);",`${item.value} > ${node.value} → ${item.value>node.value}`);
      if(item.value>node.value) {
        snapshot("node.right = insert(node.right, key);",`Call insert(${name(node.right)}, ${item.value}).`);
        node.right=insert(node.right,item,child=>{node.right=child;});
        snapshot("node.right = insert(node.right, key); // assignment",`node.right = ${name(node.right)}.`);
      } else {
        snapshot("else return node; // duplicate",`${item.value} already exists; no insertion.`);stack.pop();return node;
      }
    }
    active=[node.id];update(node);
    snapshot("updateHeight(node);",`node = ${node.value}, height = 1 + max(${height(node.left)}, ${height(node.right)}) = ${node.height}`);
    const balance=height(node.right)-height(node.left);
    snapshot("int balance = height(node.right) - height(node.left);",`balance = ${height(node.right)} - ${height(node.left)} = ${balance}`);
    const lr=balance < -1 && item.value>node.left.value;
    snapshot("if (balance < -1 && key > node.left.key)",`balance = ${balance}; ${balance < -1?`${item.value} > ${node.left.value} → ${lr}`:"balance < -1 → false; second condition skipped."}`);
    if(lr){node.left=rotateLeft(node.left);snapshot("node.left = rotateLeft(node.left);",`Left rotation at the left child; LR case.`);}
    snapshot("if (balance < -1) return rotateRight(node);",`${balance} < -1 → ${balance < -1}`);
    if(balance < -1){const result=rotateRight(node);replace(result);active=[result.id];snapshot("return rotateRight(node);",`Right rotation; subtree root is ${result.value}.`);stack.pop();return result;}
    const rl=balance>1 && item.value<node.right.value;
    snapshot("if (balance > 1 && key < node.right.key)",`balance = ${balance}; ${balance>1?`${item.value} < ${node.right.value} → ${rl}`:"balance > 1 → false; second condition skipped."}`);
    if(rl){node.right=rotateRight(node.right);snapshot("node.right = rotateRight(node.right);","Right rotation at the right child; RL case.");}
    snapshot("if (balance > 1) return rotateLeft(node);",`${balance} > 1 → ${balance>1}`);
    if(balance>1){const result=rotateLeft(node);replace(result);active=[result.id];snapshot("return rotateLeft(node);",`Left rotation; subtree root is ${result.value}.`);stack.pop();return result;}
    snapshot("return node;",`Return node ${node.value}.`);stack.pop();return node;
  }
  snapshot("Node root = null;","Start with an empty AVL tree.");
  for(const [id,value] of input.entries()){
    snapshot("root = insert(root, key);",`key = ${value}; insert into the tree.`);
    root=insert(root,{id,value},node=>{root=node;});
    snapshot("root = insert(root, key); // assignment",`root = ${name(root)}.`);
  }
  active=[];snapshot("} // complete","Insertion complete. All nodes have balance factor −1, 0, or 1.");
  return frames;
}

const circularCode = `void traverse(Node head) {
  if (head == null) return;
  Node cur = head;
  do {
    visit(cur);
    cur = cur.next;
  } while (cur != head);
}`;

function makeCircularTrace(input) {
  const nodes=input.map((value,id)=>({id,value})),frames=[],output=[];
  let cur=null;
  function emit(code,info,message=code){
    frames.push({message,traceCode:code,traceValues:`${info}\noutput = [${output.join(", ")}]`,kind:"links",items:[],active:[],done:[],extra:"",heapSize:0,doubly:true,
      linkNodes:nodes.map((node,i)=>({id:node.id,value:node.value,next:`N${nodes[(i+1)%nodes.length].id}(${nodes[(i+1)%nodes.length].value})`,prev:`N${nodes[(i+nodes.length-1)%nodes.length].id}(${nodes[(i+nodes.length-1)%nodes.length].value})`,isHead:i===0,isTail:i===nodes.length-1,current:cur===i}))});
  }
  emit("void traverse(Node head) {",`head = ${nodes.length?`N0(${nodes[0].value})`:"null"}.`);
  emit("if (head == null) return;",`head == null → ${nodes.length===0}`);
  if(!nodes.length)return frames;
  cur=0;emit("Node cur = head;",`cur = N0(${nodes[0].value}).`);
  do {
    output.push(nodes[cur].value);emit("visit(cur);",`Visit ${nodes[cur].value}.`);
    cur=(cur+1)%nodes.length;emit("cur = cur.next;",`cur = N${cur}(${nodes[cur].value}).`);
    emit("while (cur != head);",`cur = N${cur}; cur != head → ${cur!==0}`);
  } while(cur!==0);
  emit("} // return","Reached head again; stop after one cycle.");return frames;
}
