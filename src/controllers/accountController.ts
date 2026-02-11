import { Request, Response, NextFunction } from 'express'
import { AppDataSource } from '../data-source'
import { Account } from '../entities/Account'
import { Transaction } from '../entities/Transaction'

// para transferi yap
export const transfer = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { fromAccountId, toAccountId, amount } = req.body
    const amt = Number(amount)

    if (!amt || amt <= 0) {
      return res.status(400).json({ error: 'gecerli bir miktar girin' })
    }

    if (fromAccountId == toAccountId) {
      return res.status(400).json({ error: 'ayni hesaba transfer yapilamaz' })
    }

    // veritabani transaction baslat
    await AppDataSource.manager.transaction(async (manager) => {
      const accountRepo = manager.getRepository(Account)
      const txRepo = manager.getRepository(Transaction)

      const from = await accountRepo.findOne({ where: { id: fromAccountId }, relations: ['owner'] })
      const to = await accountRepo.findOne({ where: { id: toAccountId } })

      if (!from || !to) {
        throw { status: 404, message: 'hesap bulunamadi' }
      }

      // sadece kendi hesabindan transfer yapabilir (admin haric)
      if (from.owner.id !== req.user.id && req.user.role != 'admin') {
        throw { status: 403, message: 'bu islem icin yetkiniz yok' }
      }

      var fromBal = parseFloat(from.balance)
      var toBal = parseFloat(to.balance)

      console.log(`transfer: ${fromBal} -> ${toBal}, miktar: ${amt}`)

      if (fromBal < amt) {
        throw { status: 400, message: 'yetersiz bakiye' }
      }

      from.balance = (fromBal - amt).toFixed(2)
      to.balance = (toBal + amt).toFixed(2)

      await accountRepo.save(from)
      await accountRepo.save(to)

      // islem kayitlarini olustur
      const outTx = txRepo.create({ amount: String(amt * -1), type: 'transfer_out', account: from })
      const inTx = txRepo.create({ amount: String(amt), type: 'transfer_in', account: to })
      await txRepo.save([outTx, inTx])

      res.json({
        mesaj: 'transfer basarili',
        from: from.id,
        to: to.id,
        amount: amt
      })
    })
  } catch (err: any) {
    console.log('transfer hatasi:', err)
    if (err.status) {
      return res.status(err.status).json({ error: err.message })
    }
    next(err)
  }
}

// hesap detaylarini getir
export const getAccount = async (req: any, res: Response) => {
  try {
    const accountRepo = AppDataSource.getRepository(Account)
    const account = await accountRepo.findOne({
      where: { id: req.params.id },
      relations: ['owner', 'transactions']
    })
    if (!account) {
      return res.status(404).json({ error: 'hesap bulunamadi' })
    }
    res.json(account)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'bir hata olustu' })
  }
}

// yeni hesap olustur
export const createAccount = async (req: any, res: Response) => {
  try {
    const accountRepo = AppDataSource.getRepository(Account)
    const account = accountRepo.create({
      balance: '0.00',
      owner: { id: req.user.id }
    })
    const saved = await accountRepo.save(account)
    res.status(201).json(saved)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'hesap olusturulamadi' })
  }
}
