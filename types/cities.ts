export interface ICity {
  id: string;
  name: string;
  createdAt: Date;
  resources: {
    wood: number;
    metal: number;
    stone: number;
    crystals: number;
    money: number;
  };
  buildings: {
    senat: number;
    academy: number;
    casern: number;
    woodcutter: number;
    ironmine: number;
    stonemine: number;
    trader: number;
    wall: number;
    storage: number;
    grotto: number;
    temple: number;
  };
  units: {
    footSoldier: number;
    cavalry: number;
    bower: number;
    montedBow: number;
    spear: number;
    mountedSpear: number;
    gladiator: number;
    crossbower: number;
    catapult: number;
    troll: number;
  };
}
