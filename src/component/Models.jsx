import React, { use } from 'react';
import ModelCard from './ModelCard';

const Models = ({ modelsPromise, carts, setCarts }) => {
    const models = use(modelsPromise)
    // console.log(models)

    return (
        <div>
            <div className="text-center my-10">
                <h2 className='text-5xl font-bold'>Choose Your Ai Model</h2>
                <p className='text-2xl font-semibold mt-4'>One subcription gives you access to all frontier Ai models</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-30 container mx-auto">
                {
                    models.map(model => <ModelCard key={model.id} model={model} carts={carts} setCarts={setCarts}></ModelCard>)
                }
            </div>

        </div>
    );
};

export default Models;