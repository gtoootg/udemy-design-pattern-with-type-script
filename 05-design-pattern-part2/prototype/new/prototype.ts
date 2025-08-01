import lodash from "lodash";

abstract class ItemPrototype {
  private detail = { comment: [] };

  constructor(private name: string) {}

  addComment() {
    this.detail.comment.push("New comment");
  }

  abstract createCopy(): ItemPrototype;
}

class ItemManager {
  private items = {};

  public registerItem(key: string, item: ItemPrototype) {
    this.items[key] = item;
  }

  public create(key: string) {
    const item = this.items[key];
    if (item) {
      return item.createCopy();
    } else {
      throw new Error("Item not found");
    }
  }
}

class DeepCopyItem extends ItemPrototype {
  public createCopy(): ItemPrototype {
    return lodash.cloneDeep(this);
  }
}

class ShallowCopyItem extends ItemPrototype {
  public createCopy(): ItemPrototype {
    return lodash.clone(this);
  }
}

function run() {
  const itemManager = new ItemManager();

  const itemForDeepCopy = new DeepCopyItem("Deep Copy Item");
  const itemForShallowCopy = new ShallowCopyItem("Shallow Copy Item");

  itemManager.registerItem("deep", itemForDeepCopy);
  itemManager.registerItem("shallow", itemForShallowCopy);

  const itemByDeepCopy = itemManager.create("deep");
  const itemByShallowCopy = itemManager.create("shallow");

  itemByDeepCopy.addComment();
  itemByShallowCopy.addComment();

  console.log(itemForDeepCopy);
  console.log(itemForShallowCopy);
  console.log(itemByDeepCopy);
  console.log(itemByShallowCopy);
}

run();
